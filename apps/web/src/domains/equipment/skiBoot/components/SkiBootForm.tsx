import { type CreateSkiBootInput, createSkiBootInputSchema } from '@ski-blazek/api/schemas'
import { FormSection, useAppForm } from '~/components/form/SharedFormFields'
import {
	AddedItemNotice,
	EquipmentFormActions,
	type EquipmentFormMeta,
	focusField,
	useOpenCreatedItem,
} from '../../_shared/components/EquipmentForm'
import { colorOptions } from '../../_shared/helpers/colorOptions'
import { genderOptions } from '../../_shared/helpers/genderOptions'
import type { SkiBootFormValues } from '../skiBoot.types'
import { skiBootBrandOptions, skiBootLengthOptions } from '../skiBootOptions'
import { useCreateSkiBoot, useUpdateSkiBoot } from '../skiBootQueries'

// `length` starts empty: a pre-filled `0` would be read by the combobox as a
// search query and hide every size without a 0 in it.
type FormType = Omit<CreateSkiBootInput, 'length'> & { length: number | null }
type SkiBootFormProps = {
	close: () => void
	defaultValues?: SkiBootFormValues
}

export const SkiBootForm = ({ close, defaultValues }: SkiBootFormProps) => {
	const isEdit = !!defaultValues
	const initialValues: FormType = {
		brand: defaultValues?.brand ?? '',
		model: defaultValues?.model ?? null,
		length: defaultValues?.length ?? null,
		color: defaultValues?.color ?? null,
		isKids: defaultValues?.isKids ?? false,
		gender: defaultValues?.gender ?? null,
	}

	const defaultMeta: EquipmentFormMeta = {
		submitAction: null,
	}

	/**
	 * Mutations
	 */
	const createSkiBoot = useCreateSkiBoot()
	const updateSkiBoot = useUpdateSkiBoot()
	const openCreatedItem = useOpenCreatedItem()

	const form = useAppForm({
		defaultValues: initialValues,
		validators: {
			onChange: createSkiBootInputSchema,
		},
		onSubmitMeta: defaultMeta,
		onSubmit: async ({ value, meta }) => {
			const input = createSkiBootInputSchema.parse(value)
			if (isEdit) {
				await updateSkiBoot.mutateAsync({ id: defaultValues.id, ...input })
				close()
				return
			}

			const created = await createSkiBoot.mutateAsync(input)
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
			<AddedItemNotice created={createSkiBoot.data} />

			<div className="flex flex-col gap-3">
				<div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
					<form.AppField
						name="brand"
						children={(field) => (
							<field.CreatableComboboxField
								label="Značka"
								options={skiBootBrandOptions}
								placeholder="Vyberte značku"
								className="w-full"
							/>
						)}
					/>
					<form.AppField name="model" children={(field) => <field.TextField label="Model" />} />
					<form.AppField
						name="length"
						children={(field) => (
							<field.NumberComboboxField
								label="Velikost"
								options={skiBootLengthOptions}
								placeholder="Vyberte velikost"
								className="w-full"
							/>
						)}
					/>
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
