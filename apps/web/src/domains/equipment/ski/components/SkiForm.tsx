import { type CreateSkiInput, createSkiInputSchema } from '@ski-blazek/api/schemas'
import { useAppForm } from '~/components/form/SharedFormFields'
import { genderOptions } from '../../_shared/helpers/genderOptions'
import type { SkiListItem } from '../ski.types'
import { skiBrandOptions, skiLengthOptions } from '../skiOptions'
import { useCreateSki, useUpdateSki } from '../skiQueries'

// `length` starts empty: a pre-filled `0` would be read by the combobox as a
// search query and hide every size without a 0 in it.
type FormType = Omit<CreateSkiInput, 'length'> & { length: number | null }
type FormMeta = { submitAction: 'close' | 'addAnother' | null }

type SkiFormProps = {
	close: () => void
	defaultValues?: SkiListItem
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

	const defaultMeta: FormMeta = {
		submitAction: null,
	}

	/**
	 * Mutations
	 */
	const createSki = useCreateSki()
	const updateSki = useUpdateSki()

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
			} else {
				await createSki.mutateAsync(input)
			}

			if (meta.submitAction === 'close') {
				close()
			}

			if (meta.submitAction === 'addAnother') {
				form.reset()
			}
		},
	})

	return (
		<form
			onSubmit={(e) => {
				e.preventDefault()
				e.stopPropagation()
			}}
			className="flex flex-col gap-2"
		>
			<form.AppField
				name="brand"
				children={(field) => (
					<field.CreatableComboboxField
						label="Značka"
						options={skiBrandOptions}
						placeholder="Vyberte značku"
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
					/>
				)}
			/>

			<form.AppField
				name="gender"
				children={(field) => (
					<field.SelectField
						label="Pohlaví"
						options={genderOptions}
						noneLabel="Unisex"
						placeholder="Unisex"
					/>
				)}
			/>

			<form.AppField
				name="isOld"
				children={(field) => <field.CheckboxField label="Jsou starší:" />}
			/>

			<form.AppField name="isVIP" children={(field) => <field.CheckboxField label="Jsou VIP:" />} />

			<form.AppField
				name="isKids"
				children={(field) => <field.CheckboxField label="Jsou dětské:" />}
			/>

			<div className="ml-auto">
				<form.AppForm>
					{!isEdit && (
						<form.SubscribeButton
							label={'Vytvořit a přidat další'}
							onClick={() => form.handleSubmit({ submitAction: 'addAnother' })}
							variant="secondary"
							className="mr-2"
						/>
					)}
					<form.SubscribeButton
						label={isEdit ? 'Uložit změny' : 'Vytvořit lyže'}
						onClick={() => form.handleSubmit({ submitAction: 'close' })}
					/>
				</form.AppForm>
			</div>
		</form>
	)
}
