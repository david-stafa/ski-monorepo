import { type CreateSkiBootInput, createSkiBootInputSchema } from '@ski-blazek/api/schemas'
import { useAppForm } from '~/components/form/SharedFormFields'
import { colorOptions } from '../../_shared/helpers/colorOptions'
import { genderOptions } from '../../_shared/helpers/genderOptions'
import type { SkiBootListItem } from '../skiBoot.types'
import { skiBootBrandOptions, skiBootLengthOptions } from '../skiBootOptions'
import { useCreateSkiBoot, useUpdateSkiBoot } from '../skiBootQueries'

// `length` starts empty: a pre-filled `0` would be read by the combobox as a
// search query and hide every size without a 0 in it.
type FormType = Omit<CreateSkiBootInput, 'length'> & { length: number | null }
type FormMeta = { submitAction: 'close' | 'addAnother' | null }

type SkiBootFormProps = {
	close: () => void
	defaultValues?: SkiBootListItem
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

	const defaultMeta: FormMeta = {
		submitAction: null,
	}

	/**
	 * Mutations
	 */
	const createSkiBoot = useCreateSkiBoot()
	const updateSkiBoot = useUpdateSkiBoot()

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
			} else {
				await createSkiBoot.mutateAsync(input)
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
						options={skiBootBrandOptions}
						placeholder="Vyberte značku"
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
					/>
				)}
			/>

			<form.AppField
				name="length"
				children={(field) => (
					<field.NumberComboboxField
						label="Délka"
						options={skiBootLengthOptions}
						placeholder="Vyberte velikost"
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
						label={isEdit ? 'Uložit změny' : 'Vytvořit lyžařskou botu'}
						onClick={() => form.handleSubmit({ submitAction: 'close' })}
					/>
				</form.AppForm>
			</div>
		</form>
	)
}
