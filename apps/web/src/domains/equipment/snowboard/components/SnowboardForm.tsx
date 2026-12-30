import { type CreateSnowboardInput, createSnowboardInputSchema } from '@ski-blazek/api/schemas'
import { useNavigate } from '@tanstack/react-router'
import { useAppForm } from '~/components/form/SharedFormFields'
import {
	AddedItemNotice,
	EquipmentFormActions,
	type EquipmentFormMeta,
	focusField,
} from '../../_shared/components/EquipmentForm'
import { boardName } from '../../_shared/helpers/boardName'
import { adultGenderOptions } from '../../_shared/helpers/genderOptions'
import type { SnowboardFormValues } from '../snowboard.types'
import { snowboardBrandOptions, snowboardLengthOptions } from '../snowboardOptions'
import { useCreateSnowboard, useUpdateSnowboard } from '../snowboardQueries'

// `length` starts empty: a pre-filled `0` would be read by the combobox as a
// search query and hide every size without a 0 in it.
type FormType = Omit<CreateSnowboardInput, 'length'> & { length: number | null }
type SnowboardFormProps = {
	close: () => void
	defaultValues?: SnowboardFormValues
}

export const SnowboardForm = ({ close, defaultValues }: SnowboardFormProps) => {
	const isEdit = !!defaultValues
	const initialValues: FormType = {
		brand: defaultValues?.brand ?? '',
		model: defaultValues?.model ?? null,
		length: defaultValues?.length ?? null,
		gender: defaultValues?.gender ?? null,
	}

	const defaultMeta: EquipmentFormMeta = {
		submitAction: null,
	}

	/**
	 * Mutations
	 */
	const createSnowboard = useCreateSnowboard()
	const updateSnowboard = useUpdateSnowboard()
	const navigate = useNavigate()

	const form = useAppForm({
		defaultValues: initialValues,
		validators: {
			onChange: createSnowboardInputSchema,
		},
		onSubmitMeta: defaultMeta,
		onSubmit: async ({ value, meta }) => {
			const input = createSnowboardInputSchema.parse(value)
			if (isEdit) {
				await updateSnowboard.mutateAsync({ id: defaultValues.id, ...input })
				close()
				return
			}

			const created = await createSnowboard.mutateAsync(input)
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
				{createSnowboard.data && (
					<>
						Přidáno: <strong>{boardName(createSnowboard.data)}</strong>.
					</>
				)}
			</AddedItemNotice>

			<div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
				<form.AppField
					name="length"
					children={(field) => (
						<field.CreatableNumberComboboxField
							label="Délka"
							options={snowboardLengthOptions}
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
							options={snowboardBrandOptions}
							placeholder="Vyberte značku"
							className="w-full"
						/>
					)}
				/>
				<div className="sm:col-span-2">
					<form.AppField name="model" children={(field) => <field.TextField label="Model" />} />
				</div>
			</div>

			<form.AppField
				name="gender"
				children={(field) => (
					<field.SegmentedField label="Pohlaví" options={adultGenderOptions} noneLabel="Unisex" />
				)}
			/>

			<form.AppForm>
				<EquipmentFormActions
					isEdit={isEdit}
					onSubmit={(submitAction) => form.handleSubmit({ submitAction })}
				/>
			</form.AppForm>
		</form>
	)
}
