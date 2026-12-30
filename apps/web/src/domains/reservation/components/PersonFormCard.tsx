import type { EquipmentItemType } from '@ski-blazek/db/browser'
import { Button } from '@ski-blazek/ui/components/button'
import { BanIcon, TrashIcon } from 'lucide-react'
import { useState } from 'react'
import { EditedField, EditedToggle } from '~/components/form/EditedField'
import { withForm } from '~/components/form/SharedFormFields'
import type { PersonFormValues } from '../helpers/createEmptyPerson'
import { GENDER_OPTIONS } from '../helpers/genderMeta'
import type { OriginalValue } from '../helpers/getReservationEdits'
import { goggleOptions } from '../helpers/goggleOptions'
import { initialValues } from '../helpers/initialValues'
import { LEVEL_OPTIONS } from '../helpers/levelMeta'
import { personLabel } from '../helpers/personLabel'
import { poleOptions } from '../helpers/poleOptions'
import { EditBadge } from './EditBadge'
import { EquipmentComboboxField } from './EquipmentComboboxField'
import { FormSection } from './FormSection'
import { GenderIcon } from './GenderIcon'
import { RemovePersonDialog } from './RemovePersonDialog'

export const PersonFormCard = withForm({
	// only read for type inference — the real values come from the parent form
	defaultValues: initialValues(),
	props: {
		index: 0,
		onRemove: () => {},
		// false once they hold gear that has been picked up (see getPersonEditLocks),
		// and for the only person left
		canRemove: true,
		// true for the only person left, while the reservation can still be cancelled
		canCancelReservation: false,
		onCancelReservation: () => {},
		// already stored on the reservation, so removing them cancels them on save
		isSaved: false,
		// slots whose gear has been picked up or returned: shown, but not changeable
		lockedSlots: [] as EquipmentItemType[],
		excludeReservationId: undefined as string | undefined,
		// saved values of the edited fields by form path; stays empty on create
		originals: {} as Record<string, OriginalValue>,
		editCount: 0,
		// added in this edit; on create nobody is marked as new
		isNew: false,
		onRevert: (_path: string) => {},
	},
	render: function PersonFormCard({
		form,
		index,
		onRemove,
		canRemove,
		canCancelReservation,
		onCancelReservation,
		isSaved,
		lockedSlots,
		excludeReservationId,
		originals,
		editCount,
		isNew,
		onRevert,
	}) {
		const [removeOpen, setRemoveOpen] = useState(false)

		const edited = (field: keyof PersonFormValues | `equipment.${EquipmentItemType}`) => {
			const path = `people[${index}].${field}`
			return { original: originals[path], onRevert: () => onRevert(path) }
		}

		return (
			<form.Subscribe
				selector={(s) => ({
					startDate: s.values.startDate,
					endDate: s.values.endDate,
					// gear held by the other people, which this person can't also pick
					takenIds: s.values.people
						.filter((_, i) => i !== index)
						.flatMap((person) => Object.values(person.equipment))
						.filter((id) => id !== null),
				})}
			>
				{({ startDate, endDate, takenIds }) => (
					// @container: the grids below reflow on the card's own width, which
					// shrinks next to the sticky sidebar on wide screens
					<div className="@container overflow-clip rounded-2xl border bg-background">
						<div className="flex items-center gap-3 border-b bg-muted/40 px-3 py-3 md:px-4">
							<form.Subscribe
								selector={(state) => state.values.people[index]?.gender}
								children={(gender) => <GenderIcon gender={gender ?? 'MALE'} />}
							/>
							<form.Subscribe
								selector={(state) => state.values.people[index]?.name}
								children={(name) => (
									<div className="flex min-w-0 flex-col">
										<span className="truncate text-lg leading-tight font-medium">
											{personLabel(name, index)}
										</span>
										{/* once named, the number moves down here */}
										{name && (
											<span className="text-xs text-muted-foreground">Osoba {index + 1}</span>
										)}
									</div>
								)}
							/>
							<EditBadge count={editCount} isNew={isNew} />
							{canRemove && (
								<Button
									type="button"
									variant="ghost"
									size="sm"
									className="ml-auto text-muted-foreground hover:text-destructive"
									onClick={() => setRemoveOpen(true)}
								>
									<TrashIcon />
									<span className="hidden sm:inline">Odebrat</span>
									<span className="sr-only sm:hidden">Odebrat osobu</span>
								</Button>
							)}
							{canCancelReservation && (
								<Button
									type="button"
									variant="ghost"
									size="sm"
									className="ml-auto text-muted-foreground hover:text-destructive"
									onClick={onCancelReservation}
								>
									<BanIcon />
									<span className="sr-only sm:not-sr-only">Zrušit rezervaci</span>
								</Button>
							)}
							<RemovePersonDialog
								open={removeOpen}
								onOpenChange={setRemoveOpen}
								name={personLabel(form.getFieldValue(`people[${index}].name`), index)}
								isSaved={isSaved}
								onRemove={onRemove}
							/>
						</div>

						<div className="divide-y">
							<FormSection title="Osobní údaje">
								{/* phones: name / three numbers / two selects, one row each; wide: all on one row */}
								<div className="grid grid-cols-6 gap-3">
									<div className="col-span-6 @4xl:col-span-1">
										<EditedField {...edited('name')}>
											<form.AppField name={`people[${index}].name`}>
												{(subField) => <subField.TextField label="Jméno" placeholder="Jméno" />}
											</form.AppField>
										</EditedField>
									</div>

									<div className="col-span-2 @4xl:col-span-1">
										<EditedField {...edited('age')}>
											<form.AppField name={`people[${index}].age`}>
												{(subField) => (
													<subField.NumberField label="Věk" placeholder="Věk" inputMode="numeric" />
												)}
											</form.AppField>
										</EditedField>
									</div>

									<div className="col-span-2 @4xl:col-span-1">
										<EditedField {...edited('weight')}>
											<form.AppField name={`people[${index}].weight`}>
												{(subField) => (
													<subField.NumberField
														label="Váha (kg)"
														placeholder="Váha"
														inputMode="numeric"
													/>
												)}
											</form.AppField>
										</EditedField>
									</div>

									<div className="col-span-2 @4xl:col-span-1">
										<EditedField {...edited('height')}>
											<form.AppField name={`people[${index}].height`}>
												{(subField) => (
													<subField.NumberField
														label="Výška (cm)"
														placeholder="Výška"
														inputMode="numeric"
													/>
												)}
											</form.AppField>
										</EditedField>
									</div>

									<div className="col-span-3 @4xl:col-span-1">
										<EditedField {...edited('gender')}>
											<form.AppField name={`people[${index}].gender`}>
												{(subField) => (
													<subField.SelectField
														label="Pohlaví"
														placeholder="Vyberte pohlaví"
														className="w-full"
														options={GENDER_OPTIONS}
														withoutNoneOption
													/>
												)}
											</form.AppField>
										</EditedField>
									</div>

									<div className="col-span-3 @4xl:col-span-1">
										<EditedField {...edited('level')}>
											<form.AppField name={`people[${index}].level`}>
												{(subField) => (
													<subField.SelectField
														label="Zdatnost"
														placeholder="Vyberte..."
														className="w-full"
														options={LEVEL_OPTIONS}
													/>
												)}
											</form.AppField>
										</EditedField>
									</div>
								</div>
							</FormSection>

							<FormSection title="Lyže">
								<div className="grid gap-3 @xl:grid-cols-[1fr_1fr_10rem]">
									<EditedField {...edited('equipment.SKI')}>
										<form.AppField name={`people[${index}].equipment.SKI`}>
											{() => (
												<EquipmentComboboxField
													label="Lyže"
													type="SKI"
													className="w-full"
													disabled={lockedSlots.includes('SKI')}
													startDate={startDate}
													endDate={endDate}
													excludeReservationId={excludeReservationId}
													takenIds={takenIds}
												/>
											)}
										</form.AppField>
									</EditedField>
									<EditedField {...edited('equipment.SKI_BOOT')}>
										<form.AppField name={`people[${index}].equipment.SKI_BOOT`}>
											{() => (
												<EquipmentComboboxField
													label="Lyžařské boty"
													type="SKI_BOOT"
													className="w-full"
													disabled={lockedSlots.includes('SKI_BOOT')}
													startDate={startDate}
													endDate={endDate}
													excludeReservationId={excludeReservationId}
													takenIds={takenIds}
												/>
											)}
										</form.AppField>
									</EditedField>
									<EditedField {...edited('poles')}>
										<form.AppField name={`people[${index}].poles`}>
											{(subField) => (
												<subField.SelectField
													label="Hole"
													placeholder="100 cm"
													className="w-full"
													options={poleOptions}
												/>
											)}
										</form.AppField>
									</EditedField>
								</div>
							</FormSection>

							<FormSection title="Snowboard">
								<div className="grid gap-3 @xl:grid-cols-2">
									<EditedField {...edited('equipment.SNOWBOARD')}>
										<form.AppField name={`people[${index}].equipment.SNOWBOARD`}>
											{() => (
												<EquipmentComboboxField
													label="Snowboard"
													type="SNOWBOARD"
													className="w-full"
													disabled={lockedSlots.includes('SNOWBOARD')}
													startDate={startDate}
													endDate={endDate}
													excludeReservationId={excludeReservationId}
													takenIds={takenIds}
												/>
											)}
										</form.AppField>
									</EditedField>
									<EditedField {...edited('equipment.SNOWBOARD_BOOT')}>
										<form.AppField name={`people[${index}].equipment.SNOWBOARD_BOOT`}>
											{() => (
												<EquipmentComboboxField
													label="Snowboardové boty"
													type="SNOWBOARD_BOOT"
													className="w-full"
													disabled={lockedSlots.includes('SNOWBOARD_BOOT')}
													startDate={startDate}
													endDate={endDate}
													excludeReservationId={excludeReservationId}
													takenIds={takenIds}
												/>
											)}
										</form.AppField>
									</EditedField>
								</div>
							</FormSection>

							<FormSection title="Helma a brýle">
								<div className="grid gap-3 @xl:grid-cols-[1fr_10rem]">
									<EditedField {...edited('equipment.HELMET')}>
										<form.AppField name={`people[${index}].equipment.HELMET`}>
											{() => (
												<EquipmentComboboxField
													label="Helma"
													type="HELMET"
													className="w-full"
													disabled={lockedSlots.includes('HELMET')}
													startDate={startDate}
													endDate={endDate}
													excludeReservationId={excludeReservationId}
													takenIds={takenIds}
												/>
											)}
										</form.AppField>
									</EditedField>
									<EditedField {...edited('goggles')}>
										<form.AppField name={`people[${index}].goggles`}>
											{(subField) => (
												<subField.SelectField
													label="Brýle"
													placeholder="Bez brýlí"
													noneLabel="Bez brýlí"
													className="w-full"
													options={goggleOptions}
												/>
											)}
										</form.AppField>
									</EditedField>
								</div>
							</FormSection>

							<FormSection title="Doplňky a poznámka">
								<div className="flex flex-wrap gap-2">
									<EditedToggle {...edited('skiCover')}>
										<form.AppField name={`people[${index}].skiCover`}>
											{(subField) => <subField.CheckboxField label="Obal na lyže" />}
										</form.AppField>
									</EditedToggle>
									<EditedToggle {...edited('bootCover')}>
										<form.AppField name={`people[${index}].bootCover`}>
											{(subField) => <subField.CheckboxField label="Obal na boty" />}
										</form.AppField>
									</EditedToggle>
									<EditedToggle {...edited('backProtection')}>
										<form.AppField name={`people[${index}].backProtection`}>
											{(subField) => <subField.CheckboxField label="Páteřák" />}
										</form.AppField>
									</EditedToggle>
								</div>
								<EditedField {...edited('note')}>
									<form.AppField name={`people[${index}].note`}>
										{(subField) => (
											<subField.TextAreaField
												label="Poznámka"
												placeholder="Např. preferuje kratší lyže"
											/>
										)}
									</form.AppField>
								</EditedField>
							</FormSection>
						</div>
					</div>
				)}
			</form.Subscribe>
		)
	},
})
