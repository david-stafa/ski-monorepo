import { type CreateSkiInput, createSkiInputSchema } from '@ski-blazek/api/schemas'
import { useNavigate } from '@tanstack/react-router'
import { FormSection, useAppForm } from '~/components/form/SharedFormFields'
import {
	AddedItemNotice,
	EquipmentFormActions,
	type EquipmentFormMeta,
	focusField,
} from '../../_shared/components/EquipmentForm'
import { boardName } from '../../_shared/helpers/boardName'
import { adultGenderOptions, kidsGenderOptions } from '../../_shared/helpers/genderOptions'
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
	const navigate = useNavigate()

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
				focusField('length')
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
				{createSki.data && (
					<>
						Přidáno: <strong>{boardName(createSki.data)}</strong>.
					</>
				)}
			</AddedItemNotice>

			<div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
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
				<div className="sm:col-span-2">
					<form.AppField name="model" children={(field) => <field.TextField label="Model" />} />
				</div>
			</div>

			<form.Subscribe
				selector={(state) => state.values.isKids}
				children={(isKids) => (
					<form.AppField
						name="gender"
						children={(field) => (
							<field.SegmentedField
								label="Pohlaví"
								options={isKids ? kidsGenderOptions : adultGenderOptions}
								noneLabel="Unisex"
							/>
						)}
					/>
				)}
			/>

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
