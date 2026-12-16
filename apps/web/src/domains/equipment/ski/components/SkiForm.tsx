import { type CreateSkiInput, createSkiInputSchema } from '@ski-blazek/api/schemas'
import { FormSection, useAppForm } from '~/components/form/SharedFormFields'
import {
	AddedItemNotice,
	EquipmentFormActions,
	type EquipmentFormMeta,
	focusField,
	useOpenCreatedItem,
} from '../../_shared/components/EquipmentForm'
import { genderOptions } from '../../_shared/helpers/genderOptions'
import type { SkiFormValues } from '../ski.types'
import { skiBrandOptions, skiLengthOptions } from '../skiOptions'
import { useCreateSki, useUpdateSki } from '../skiQueries'

// `length` starts empty: a pre-filled `0` would be read by the combobox as a
// search query and hide every size without a 0 in it.
type FormType = Omit<CreateSkiInput, 'length'> & { length: number | null }

type SkiFormProps = {
	close: () => void
	defaultValues?: SkiFormValues
}

export const SkiForm = ({ close, defaultValues }: SkiFormProps) => {
	const isEdit = !!defaultValues
	const initialValues: FormType = {
		brand: defaultValues?.brand ?? '',
		model: defaultValues?.model ?? null,
		length: defaultValues?.length ?? null,
		isOld: defaultValues?.isOld ?? false,
		isVIP: defaultValues?.isVIP ?? false,
		isKids: defaultValues?.isKids ?? false,
		gender: defaultValues?.gender ?? null,
	}

	const defaultMeta: EquipmentFormMeta = {
		submitAction: null,
	}

	/**
	 * Mutations
	 */
	const createSki = useCreateSki()
	const updateSki = useUpdateSki()
	const openCreatedItem = useOpenCreatedItem()

	const form = useAppForm({
		defaultValues: initialValues,
		validators: {
			onChange: createSkiInputSchema,
		},
		onSubmitMeta: defaultMeta,
		onSubmit: async ({ value, meta }) => {
			const input = createSkiInputSchema.parse(value)
			if (isEdit) {
				await updateSki.mutateAsync({ id: defaultValues.id, ...input })
				close()
				return
			}

			const created = await createSki.mutateAsync(input)
			if (meta.submitAction === 'addAnother') {
				// Items usually come in batches of one brand, so the brand stays.
				// keepDefaultValues: otherwise the next render sees new defaults and
				// resets the form again, dropping the brand.
				form.reset({ ...initialValues, brand: value.brand }, { keepDefaultValues: true })
				focusField('model')
			} else {
				close()
				openCreatedItem(created)
			}
		},
	})

	return (
		<form
			onSubmit={(e) => {
				e.preventDefault()
				e.stopPropagation()
			}}
			className="flex flex-col gap-6"
		>
			<AddedItemNotice created={createSki.data} />

			<div className="flex flex-col gap-3">
				<div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
					<form.AppField
						name="brand"
						children={(field) => (
							<field.CreatableComboboxField
								label="Značka"
								options={skiBrandOptions}
								placeholder="Vyberte značku"
								className="w-full"
							/>
						)}
					/>
					<form.AppField name="model" children={(field) => <field.TextField label="Model" />} />
					<form.AppField
						name="length"
						children={(field) => (
							<field.CreatableNumberComboboxField
								label="Délka"
								options={skiLengthOptions}
								unit="cm"
								placeholder="Vyberte délku"
								className="w-full"
							/>
						)}
					/>
				</div>
			</div>

			<div className="flex flex-col gap-3">
				<form.AppField
					name="gender"
					children={(field) => (
						<field.SegmentedField label="Pohlaví" options={genderOptions} noneLabel="Unisex" />
					)}
				/>
			</div>

			<FormSection title="Označení">
				<div className="flex flex-wrap gap-2">
					<form.AppField name="isOld" children={(field) => <field.ToggleField label="Starší" />} />
					<form.AppField name="isVIP" children={(field) => <field.ToggleField label="VIP" />} />
					<form.AppField name="isKids" children={(field) => <field.ToggleField label="Dětské" />} />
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
