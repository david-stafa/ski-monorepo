import {
	type CreateSnowboardBootInput,
	createSnowboardBootInputSchema,
} from '@ski-blazek/api/schemas'
import { useNavigate } from '@tanstack/react-router'
import { FormSection, useAppForm } from '~/components/form/SharedFormFields'
import {
	AddedItemNotice,
	EquipmentFormActions,
	type EquipmentFormMeta,
	focusField,
} from '../../_shared/components/EquipmentForm'
import { formatArticleNumber } from '../../_shared/helpers/formatArticleNumber'
import { adultGenderOptions, kidsGenderOptions } from '../../_shared/helpers/genderOptions'
import type { SnowboardBootFormValues } from '../snowboardBoot.types'
import { snowboardBootBrandOptions, snowboardBootLengthOptions } from '../snowboardBootOptions'
import { useCreateSnowboardBoot, useUpdateSnowboardBoot } from '../snowboardBootQueries'

// `length` starts empty: a pre-filled `0` would be read by the combobox as a
// search query and hide every size without a 0 in it.
type FormType = Omit<CreateSnowboardBootInput, 'length'> & { length: number | null }
type SnowboardBootFormProps = {
	close: () => void
	defaultValues?: SnowboardBootFormValues
}

export const SnowboardBootForm = ({ close, defaultValues }: SnowboardBootFormProps) => {
	const isEdit = !!defaultValues
	const initialValues: FormType = {
		brand: defaultValues?.brand ?? '',
		model: defaultValues?.model ?? null,
		length: defaultValues?.length ?? null,
		isBoa: defaultValues?.isBoa ?? false,
		isKids: defaultValues?.isKids ?? false,
		gender: defaultValues?.gender ?? null,
	}

	const defaultMeta: EquipmentFormMeta = {
		submitAction: null,
	}

	/**
	 * Mutations
	 */
	const createSnowboardBoot = useCreateSnowboardBoot()
	const updateSnowboardBoot = useUpdateSnowboardBoot()
	const navigate = useNavigate()

	const form = useAppForm({
		defaultValues: initialValues,
		validators: {
			onChange: createSnowboardBootInputSchema,
		},
		onSubmitMeta: defaultMeta,
		onSubmit: async ({ value, meta }) => {
			const input = createSnowboardBootInputSchema.parse(value)
			if (isEdit) {
				await updateSnowboardBoot.mutateAsync({ id: defaultValues.id, ...input })
				close()
				return
			}

			const created = await createSnowboardBoot.mutateAsync(input)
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
				{createSnowboardBoot.data && (
					<>
						Přidáno pod číslem{' '}
						<strong>{formatArticleNumber(createSnowboardBoot.data.equipmentItem)}</strong>.
					</>
				)}
			</AddedItemNotice>

			<div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
				<form.AppField
					name="brand"
					children={(field) => (
						<field.CreatableComboboxField
							label="Značka"
							options={snowboardBootBrandOptions}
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
							options={snowboardBootLengthOptions}
							placeholder="Vyberte velikost"
							className="w-full"
						/>
					)}
				/>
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
					<form.AppField
						name="isBoa"
						children={(field) => <field.ToggleField label="BOA systém" />}
					/>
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
