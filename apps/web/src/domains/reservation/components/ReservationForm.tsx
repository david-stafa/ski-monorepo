import {
	canCancel,
	createEmptyEquipment,
	type ReservationDetail,
	reservationInputSchema,
	seasonPickupDate,
	seasonReturnDeadline,
	updateReservationInputSchema,
} from '@ski-blazek/api/schemas'
import { Button } from '@ski-blazek/ui/components/button'
import { toast } from '@ski-blazek/ui/components/toast'
import { useStore } from '@tanstack/react-form'
import { useNavigate } from '@tanstack/react-router'
import { FileTextIcon, UserPlusIcon, UserXIcon } from 'lucide-react'
import { useRef, useState } from 'react'
import { DateRangeField } from '~/components/form/DateRangeField'
import { EditedField } from '~/components/form/EditedField'
import { useAppForm, withForm } from '~/components/form/SharedFormFields'
import { UnsavedChangesDialog } from '~/components/form/UnsavedChangesDialog'
import { PageHeader } from '~/components/ui/PageHeader'
import { notifyError } from '~/lib/notify'
import { createEmptyPerson } from '../helpers/createEmptyPerson'
import { getPersonEditLocks } from '../helpers/getPersonEditLocks'
import {
	countChanges,
	countChangesToSave,
	countUnsavedChanges,
	getReservationEdits,
	isSameInput,
	withoutTakenGear,
} from '../helpers/getReservationEdits'
import {
	type InitialValuesProps,
	initialValues,
	type ReservationFormValues,
} from '../helpers/initialValues'
import { useCreateReservation, useUpdateReservation } from '../reservationQueries'
import { useGearLabel } from '../useGearLabel'
import { CancelReservationDialog } from './CancelReservationDialog'
import { EditBadge } from './EditBadge'
import { FormSection } from './FormSection'
import { PersonFormCard } from './PersonFormCard'

// false when saving on the way to another page, which then opens instead
const defaultMeta = { openDetail: true }

type ReservationFormProps = {
	reservation?: ReservationDetail
	searchParams?: InitialValuesProps
}

export const ReservationForm = ({ reservation, searchParams }: ReservationFormProps) => {
	const isEdit = Boolean(reservation?.id)
	const navigate = useNavigate()
	const createReservation = useCreateReservation()
	const updateReservation = useUpdateReservation()

	const defaultValues: ReservationFormValues = reservation ?? initialValues(searchParams)

	// TanStack Form's array API has no row ids, and the array index is not a
	// stable React key — once a row can be removed, index keys hand a row's
	// mounted state (including each EquipmentComboboxField's query) to its
	// neighbour. Form values stay identical to the API payload, so identity
	// lives beside them and is mutated in lockstep with the array. An existing
	// person already carries a stable id; only new rows need one made up.
	const [personKeys, setPersonKeys] = useState<string[]>(() =>
		defaultValues.people.map((person) => person.id ?? crypto.randomUUID())
	)

	// also true once the reservation is cancelled: nothing is left to save.
	// a ref, because leaving right after the save happens before a re-render
	const isSaved = useRef(false)
	const [cancelOpen, setCancelOpen] = useState(false)

	const form = useAppForm({
		defaultValues,
		onSubmitMeta: defaultMeta,
		validators: {
			onChange: reservationInputSchema,
		},
		listeners: {
			// availability is date-dependent, so a range change can silently
			// invalidate gear already picked — drop every selection and make the
			// user re-pick from the new availability list
			onChange: ({ formApi, fieldApi }) => {
				// TODO: Clear only the gear that is no longer available, rather than all of it
				// This is the reasong why date range is disabled in edit mode
				const clearPickedGear = () => {
					formApi.state.values.people.forEach((person, i) => {
						const hasSelection = Object.values(person.equipment).some(Boolean)
						if (!hasSelection) return
						formApi.setFieldValue(`people[${i}].equipment`, createEmptyEquipment())
					})
				}

				// Ticking Seasonal fills in the season return deadline as the end date.
				// Unticking leaves the dates alone.
				if (fieldApi.name === 'seasonal') {
					if (!fieldApi.state.value) return

					const deadline = seasonReturnDeadline(formApi.state.values.startDate)
					const pickUp = seasonPickupDate(formApi.state.values.startDate)
					// e.g. prefilled from a fitting — the end date is already right
					if (
						deadline.getTime() === formApi.state.values.endDate.getTime() &&
						pickUp.getTime() === formApi.state.values.startDate.getTime()
					)
						return

					formApi.setFieldValue('endDate', deadline)
					formApi.setFieldValue('startDate', pickUp)
					clearPickedGear()
					return
				}

				if (fieldApi.name === 'startDate' || fieldApi.name === 'endDate') {
					clearPickedGear()
				}
			},
		},

		onSubmit: async ({ value, meta }) => {
			let reservationId: string
			if (reservation) {
				reservationId = reservation.id
				// updatedAt comes from the form's values, not from `reservation`: a
				// refetch replaces that one while the user is still editing
				await updateReservation.mutateAsync(
					updateReservationInputSchema.parse({ ...value, id: reservationId })
				)
			} else {
				const created = await createReservation.mutateAsync(reservationInputSchema.parse(value))
				reservationId = created.reservation.id
			}

			isSaved.current = true
			if (meta.openDetail) {
				await navigate({ to: '/reservation/$reservationId', params: { reservationId } })
			}
		},
	})

	const gearLabel = useGearLabel(reservation)
	const values = useStore(form.store, (state) => state.values)
	const isSaving = useStore(form.store, (state) => state.isSubmitting)
	// null on create: there is nothing saved to compare with
	const edits = reservation ? getReservationEdits(reservation, values, gearLabel) : null
	const originals = edits?.originals ?? {}

	const revertField = (path: string) => {
		// the path is built at runtime, so its value type can't be checked here
		form.setFieldValue(path as 'name', originals[path]?.value as string)
	}

	const restorePerson = (person: ReservationDetail['people'][number]) => {
		setPersonKeys((keys) => [...keys, person.id])
		form.pushFieldValue('people', withoutTakenGear(person, values.people))
	}

	const discardEdits = () => {
		if (!reservation || !edits) return
		const discarded = { values, personKeys }
		setPersonKeys(reservation.people.map(({ id }) => id))
		form.reset()
		// one click drops every edit, so it can be taken back
		toast.add({
			title: `Zahozeno: ${countChanges(edits.total)}`,
			timeout: 8000,
			actionProps: {
				children: 'Vzít zpět',
				onClick: () => {
					setPersonKeys(discarded.personKeys)
					form.reset(discarded.values, { keepDefaultValues: true })
					// an untouched form takes over refetched data, which would drop the
					// edits again
					form.setFieldMeta('name', (meta) => ({ ...meta, isTouched: true }))
				},
			},
		})
	}

	const hasEdits = edits !== null && edits.total > 0
	const nothingToSave = edits !== null && edits.total === 0

	const hasUnsavedChanges = () => {
		if (isSaved.current) return false
		return edits ? edits.total > 0 : !isSameInput(values, defaultValues)
	}

	const saveBeforeLeaving = async () => {
		try {
			await form.handleSubmit({ openDetail: false })
		} catch {
			// the mutation has already shown its own error
			return false
		}
		if (!form.state.isValid) {
			notifyError('Rezervaci nejde uložit', 'Opravte údaje označené červeně.')
		}
		return form.state.isSubmitSuccessful
	}

	// what is saved, not what is in the form: cancelling also covers people
	// removed here but not saved yet
	const savedItemStatuses =
		reservation?.people.flatMap((person) => Object.values(person.slotStatuses)) ?? []
	const cancellable =
		reservation !== undefined &&
		canCancel(reservation.status, [
			...reservation.people.map((person) => person.status),
			...savedItemStatuses,
		])

	const openDetailAfterCancel = () => {
		if (!reservation) return
		isSaved.current = true
		navigate({
			to: '/reservation/$reservationId',
			params: { reservationId: reservation.id },
		})
	}

	const getSubmitLabel = () => {
		if (!edits) return 'Vytvořit rezervaci'
		if (edits.total === 0) return 'Žádné změny'
		return `Uložit ${countChangesToSave(edits.total)}`
	}
	const submitLabel = getSubmitLabel()

	return (
		<div className="flex flex-col gap-4">
			<UnsavedChangesDialog
				hasUnsavedChanges={hasUnsavedChanges}
				title={edits ? 'Uložit změny před odchodem?' : 'Rezervace ještě není vytvořená'}
				description={
					edits
						? `Máte ${countUnsavedChanges(edits.total)}.`
						: 'Když odejdete, vyplněné údaje se ztratí.'
				}
				saveLabel={edits ? 'Uložit a odejít' : 'Vytvořit a odejít'}
				isSaving={isSaving}
				onSave={saveBeforeLeaving}
			/>
			{reservation && (
				<CancelReservationDialog
					open={cancelOpen}
					onOpenChange={setCancelOpen}
					reservation={{
						...reservation,
						_count: {
							people: reservation.people.length,
							reservationItems: savedItemStatuses.length,
						},
					}}
					note={
						hasEdits
							? 'Rezervace se zruší hned, ne až po uložení. Neuložené změny se zahodí.'
							: 'Rezervace se zruší hned, ne až po uložení.'
					}
					onSuccess={openDetailAfterCancel}
				/>
			)}
			<PageHeader
				title={isEdit ? 'Upravit rezervaci' : 'Vytvořit rezervaci'}
				back={
					reservation
						? {
								to: '/reservation/$reservationId',
								params: { reservationId: reservation.id },
								label: reservation.name,
							}
						: { to: '/reservation', label: 'Rezervace' }
				}
			/>

			<form
				// one column on phones; from xl the reservation details stick to the
				// left while the people scroll past on the right
				className="flex flex-col gap-4 xl:grid xl:grid-cols-[22rem_minmax(0,1fr)] xl:items-start xl:gap-6"
				onSubmit={(e) => {
					e.preventDefault()
					e.stopPropagation()
					form.handleSubmit()
				}}
			>
				<div className="flex flex-col gap-4 xl:sticky xl:top-4">
					<section className="@container overflow-clip rounded-2xl border bg-background">
						<div className="flex items-center gap-3 border-b bg-muted/40 px-3 py-3 md:px-4">
							<FileTextIcon
								className="rounded-full bg-primary p-1.5 text-primary-foreground"
								size={30}
							/>
							<span className="text-lg font-medium">Základní údaje</span>
							<EditBadge count={edits?.baseCount ?? 0} />
						</div>
						<div className="divide-y">
							<FormSection title="Termín">
								<div className="flex flex-wrap items-start gap-x-6 gap-y-3">
									<DateRangeField
										disabled={isEdit}
										form={form}
										fields={{ startDate: 'startDate', endDate: 'endDate' }}
										label="Termín rezervace"
									/>
									{/* create-only, like the dates: shown on edit so staff can see it */}
									<form.AppField
										name="seasonal"
										children={(field) => (
											<field.CheckboxField
												label="Sezónní"
												disabled={isEdit}
												orientation="stacked"
											/>
										)}
									/>
								</div>
							</FormSection>
							<FormSection title="Kontakt">
								<div className="grid gap-3 @sm:grid-cols-2">
									<EditedField original={originals.name} onRevert={() => revertField('name')}>
										<form.AppField
											name="name"
											children={(field) => (
												<field.TextField label="Jméno" placeholder="Zadejte jméno" />
											)}
										/>
									</EditedField>
									<EditedField
										original={originals.phoneNumber}
										onRevert={() => revertField('phoneNumber')}
									>
										<form.AppField
											name="phoneNumber"
											children={(field) => (
												<field.TextField
													label="Telefon"
													placeholder="123 456 789"
													type="tel"
													inputMode="tel"
												/>
											)}
										/>
									</EditedField>
								</div>
								<EditedField original={originals.note} onRevert={() => revertField('note')}>
									<form.AppField
										name="note"
										children={(field) => (
											<field.TextAreaField label="Poznámka" placeholder="Zadejte poznámku" />
										)}
									/>
								</EditedField>
							</FormSection>
						</div>
					</section>

					{/* the save button lives here on wide screens; phones get the bar at the bottom */}
					<div className="hidden flex-col gap-3 rounded-2xl border bg-muted/40 p-4 xl:flex">
						<ReservationSummary form={form} compact={false} />
						<form.AppForm>
							<form.SubscribeButton
								label={submitLabel}
								size="lg"
								className="w-full"
								disabled={nothingToSave}
							/>
						</form.AppForm>
						{hasEdits && (
							<Button
								type="button"
								variant="ghost"
								size="lg"
								disabled={isSaving}
								onClick={discardEdits}
							>
								Zahodit
							</Button>
						)}
					</div>
				</div>

				<form.AppField name="people" mode="array">
					{(peopleField) => {
						// personKeys and the people array must only ever change
						// together — a desync misaligns every row's React key
						const addPerson = () => {
							setPersonKeys((keys) => [...keys, crypto.randomUUID()])
							peopleField.pushValue(createEmptyPerson())
						}

						const removePerson = (index: number) => {
							setPersonKeys((keys) => keys.filter((_, i) => i !== index))
							peopleField.removeValue(index)
						}

						const isOnlyPerson = peopleField.state.value.length === 1

						return (
							<div className="flex flex-col gap-4">
								{peopleField.state.value.map((person, i) => {
									const saved = reservation?.people.find(({ id }) => id === person.id)
									const { lockedSlots, canRemove } = getPersonEditLocks(saved)
									return (
										<PersonFormCard
											key={personKeys[i]}
											form={form}
											index={i}
											onRemove={() => removePerson(i)}
											canRemove={canRemove && !isOnlyPerson}
											canCancelReservation={isOnlyPerson && cancellable}
											onCancelReservation={() => setCancelOpen(true)}
											isSaved={saved !== undefined}
											lockedSlots={lockedSlots}
											excludeReservationId={reservation?.id}
											originals={originals}
											editCount={edits?.people[i]?.count ?? 0}
											isNew={edits?.people[i]?.isNew ?? false}
											onRevert={revertField}
										/>
									)
								})}
								{edits?.removedPeople.map((person) => (
									<RemovedPersonRow
										key={person.id}
										name={person.name || 'Osoba bez jména'}
										onRestore={() => restorePerson(person)}
									/>
								))}
								<Button
									onClick={addPerson}
									type="button"
									variant="outline"
									size="lg"
									className="h-14 rounded-2xl border-dashed text-muted-foreground"
								>
									<UserPlusIcon />
									Přidat další osobu
								</Button>
							</div>
						)
					}}
				</form.AppField>

				{/* sticks to the bottom of the screen while the form is scrolled */}
				<div className="sticky bottom-0 -mx-2 flex items-center gap-3 border-t bg-background/95 px-3 py-3 backdrop-blur md:-mx-4 md:px-4 xl:hidden">
					<div className="min-w-0 flex-1">
						{/* a phone has no room for the counts next to both buttons */}
						{hasEdits ? (
							<Button
								type="button"
								variant="ghost"
								size="lg"
								disabled={isSaving}
								onClick={discardEdits}
							>
								Zahodit
							</Button>
						) : (
							<ReservationSummary form={form} compact />
						)}
					</div>
					<form.AppForm>
						<form.SubscribeButton label={submitLabel} size="lg" disabled={nothingToSave} />
					</form.AppForm>
				</div>
			</form>
		</div>
	)
}

/** Someone saved on the reservation who gets cancelled on save. */
const RemovedPersonRow = ({ name, onRestore }: { name: string; onRestore: () => void }) => (
	<div className="flex items-center gap-3 rounded-2xl border border-dashed border-destructive/50 px-4 py-3">
		<UserXIcon className="size-5 shrink-0 text-destructive" />
		<div className="min-w-0 flex-1">
			<s className="font-medium">{name}</s>
			<p className="text-sm text-muted-foreground">
				Po uložení bude osoba zrušena a její vybavení se uvolní.
			</p>
		</div>
		<Button type="button" variant="outline" size="sm" onClick={onRestore}>
			Vrátit zpět
		</Button>
	</div>
)

/** How many people and how much gear the reservation holds so far. */
const ReservationSummary = withForm({
	// only read for type inference — the real values come from the parent form
	defaultValues: initialValues(),
	props: { compact: false },
	render: function ReservationSummary({ form, compact }) {
		return (
			<form.Subscribe
				selector={(state) => ({
					people: state.values.people.length,
					gear: state.values.people.reduce(
						(count, person) => count + Object.values(person.equipment).filter(Boolean).length,
						0
					),
				})}
			>
				{({ people, gear }) =>
					compact ? (
						<p className="truncate text-sm text-muted-foreground">
							Osob: <b className="text-foreground">{people}</b> · Vybavení:{' '}
							<b className="text-foreground">{gear}</b>
						</p>
					) : (
						<dl className="grid grid-cols-2 gap-3 text-sm">
							<div className="rounded-lg border bg-background p-3">
								<dt className="text-muted-foreground">Osob</dt>
								<dd className="text-2xl font-semibold">{people}</dd>
							</div>
							<div className="rounded-lg border bg-background p-3">
								<dt className="text-muted-foreground">Vybavení</dt>
								<dd className="text-2xl font-semibold">{gear}</dd>
							</div>
						</dl>
					)
				}
			</form.Subscribe>
		)
	},
})
