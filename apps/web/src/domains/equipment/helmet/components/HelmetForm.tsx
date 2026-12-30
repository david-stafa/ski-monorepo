import { type CreateHelmetInput, createHelmetInputSchema } from '@ski-blazek/api/schemas'
import { useNavigate } from '@tanstack/react-router'
import { FormSection, useAppForm } from '~/components/form/SharedFormFields'
import {
	AddedItemNotice,
	EquipmentFormActions,
	type EquipmentFormMeta,
	focusField,
} from '../../_shared/components/EquipmentForm'
import { colorOptions } from '../../_shared/helpers/colorOptions'
import { formatArticleNumber } from '../../_shared/helpers/formatArticleNumber'
import { adultGenderOptions } from '../../_shared/helpers/genderOptions'
import type { HelmetFormValues } from '../helmet.types'
import { helmetBrandOptions, helmetSizeOptions } from '../helmetOptions'
import { useCreateHelmet, useUpdateHelmet } from '../helmetQueries'

type FormType = CreateHelmetInput
type HelmetFormProps = {
	close: () => void
	defaultValues?: HelmetFormValues
}

export const HelmetForm = ({ close, defaultValues }: HelmetFormProps) => {
	const isEdit = !!defaultValues
	const initialValues: FormType = {
		brand: defaultValues?.brand ?? '',
		model: defaultValues?.model ?? null,
		size: defaultValues?.size ?? null,
		circumferenceMin: defaultValues?.circumferenceMin ?? null,
		circumferenceMax: defaultValues?.circumferenceMax ?? null,
		color: defaultValues?.color ?? '',
		description: defaultValues?.description ?? '',
		withIntegratedGoggles: defaultValues?.withIntegratedGoggles ?? false,
		gender: defaultValues?.gender ?? null,
	}

	const defaultMeta: EquipmentFormMeta = {
		submitAction: null,
	}

	/**
	 * Mutations
	 */
	const createHelmet = useCreateHelmet()
	const updateHelmet = useUpdateHelmet()
	const navigate = useNavigate()

	const form = useAppForm({
		defaultValues: initialValues,
		validators: {
			onChange: createHelmetInputSchema,
		},
		listeners: {
			// A fixed-size helmet is stored as a range with equal ends, so the form
			// only ever shows it one input and mirrors it into the other. Doing that
			// here rather than on submit keeps form state identical to the payload,
			// so the schema's min/max rules validate what will actually be saved.
			onChange: ({ formApi, fieldApi }) => {
				if (fieldApi.name !== 'size' && fieldApi.name !== 'circumferenceMin') return
				if (formApi.state.values.size === 'ADJUSTABLE' || formApi.state.values.size === null) return

				formApi.setFieldValue('circumferenceMax', formApi.state.values.circumferenceMin)
			},
		},
		onSubmitMeta: defaultMeta,
		onSubmit: async ({ value, meta }) => {
			if (isEdit) {
				await updateHelmet.mutateAsync({ id: defaultValues.id, ...value })
				close()
				return
			}

			const created = await createHelmet.mutateAsync(value)
			if (meta.submitAction === 'addAnother') {
				// Items usually come in batches of one brand, so the brand stays.
				// keepDefaultValues: otherwise the next render sees new defaults and
				// resets the form again, dropping the brand.
				form.reset({ ...initialValues, brand: value.brand }, { keepDefaultValues: true })
				focusField('model')
			} else {
				close()
				navigate({
					to: '/equipment/$equipmentId',
					params: { equipmentId: created.equipmentItem.id },
				})
			}
		},
	})

	return (
		<form
			onSubmit={(e) => {
				e.preventDefault()
				e.stopPropagation()
			}}
			className="flex flex-col gap-4.5"
		>
			<AddedItemNotice>
				{createHelmet.data && (
					<>
						Přidáno pod číslem{' '}
						<strong>{formatArticleNumber(createHelmet.data.equipmentItem)}</strong>.
					</>
				)}
			</AddedItemNotice>

			<div className="flex flex-col gap-3">
				<div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
					<form.AppField
						name="brand"
						children={(field) => (
							<field.CreatableComboboxField
								label="Značka"
								options={helmetBrandOptions}
								placeholder="Vyberte značku"
								className="w-full"
							/>
						)}
					/>
					<form.AppField name="model" children={(field) => <field.TextField label="Model" />} />
					<form.AppField
						name="color"
						children={(field) => (
							<field.CreatableComboboxField
								label="Barva"
								options={colorOptions}
								placeholder="Vyberte barvu"
								className="w-full"
							/>
						)}
					/>
				</div>
				<form.AppField name="description" children={(field) => <field.TextField label="Popis" />} />
			</div>

			<div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
				<form.AppField
					name="size"
					children={(field) => (
						<field.SelectField
							label="Velikost"
							options={helmetSizeOptions}
							noneLabel="Neuvedena"
							placeholder="Neuvedena"
							className="w-full"
						/>
					)}
				/>
				{/* Only an adjustable shell spans a range, so every other helmet gets a
				    single "Obvod" input and never has to type the same number twice. */}
				<form.Subscribe
					selector={(state) => state.values.size}
					children={(size) =>
						size === null || size === 'ADJUSTABLE' ? (
							<div className="grid grid-cols-2 gap-3">
								<form.AppField
									name="circumferenceMin"
									children={(field) => <field.NumberField label="Obvod od (cm)" />}
								/>
								<form.AppField
									name="circumferenceMax"
									children={(field) => <field.NumberField label="Obvod do (cm)" />}
								/>
							</div>
						) : (
							<form.AppField
								name="circumferenceMin"
								children={(field) => <field.NumberField label="Obvod (cm)" />}
							/>
						)
					}
				/>
			</div>

			<form.AppField
				name="gender"
				children={(field) => (
					<field.SegmentedField label="Pohlaví" options={adultGenderOptions} noneLabel="Unisex" />
				)}
			/>

			<FormSection title="Označení">
				<div className="flex flex-wrap gap-2">
					<form.AppField
						name="withIntegratedGoggles"
						children={(field) => <field.ToggleField label="Integrované brýle" />}
					/>
				</div>
			</FormSection>

			<form.AppForm>
				<EquipmentFormActions
					isEdit={isEdit}
					onSubmit={(submitAction) => form.handleSubmit({ submitAction })}
				/>
			</form.AppForm>
		</form>
	)
}
