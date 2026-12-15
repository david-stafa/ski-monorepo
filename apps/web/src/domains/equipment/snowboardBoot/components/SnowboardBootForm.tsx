import {
	type CreateSnowboardBootInput,
	createSnowboardBootInputSchema,
} from '@ski-blazek/api/schemas'
import { useAppForm } from '~/components/form/SharedFormFields'
import { genderOptions } from '../../_shared/helpers/genderOptions'
import type { SnowboardBootListItem } from '../snowboardBoot.types'
import { snowboardBootBrandOptions, snowboardBootLengthOptions } from '../snowboardBootOptions'
import { useCreateSnowboardBoot, useUpdateSnowboardBoot } from '../snowboardBootQueries'

// `length` starts empty: a pre-filled `0` would be read by the combobox as a
// search query and hide every size without a 0 in it.
type FormType = Omit<CreateSnowboardBootInput, 'length'> & { length: number | null }
type FormMeta = { submitAction: 'close' | 'addAnother' | null }

type SnowboardBootFormProps = {
	close: () => void
	defaultValues?: SnowboardBootListItem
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

	const defaultMeta: FormMeta = {
		submitAction: null,
	}

	/**
	 * Mutations
	 */
	const createSnowboardBoot = useCreateSnowboardBoot()
	const updateSnowboardBoot = useUpdateSnowboardBoot()

	const form = useAppForm({
		defaultValues: initialValues,
		validators: {
			onChange: createSnowboardBootInputSchema,
		},
		onSubmitMeta: defaultMeta,
		onSubmit: async ({ value, meta }) => {
			const input = createSnowboardBootInputSchema.parse(value)
			if (isEdit) {
				await updateSnowboardBoot.mutateAsync({
					id: defaultValues.id,
					...input,
				})
			} else {
				await createSnowboardBoot.mutateAsync(input)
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
						options={snowboardBootBrandOptions}
						placeholder="Vyberte značku"
					/>
				)}
			/>

			<form.AppField name="model" children={(field) => <field.TextField label="Model" />} />

			<form.AppField
				name="length"
				children={(field) => (
					<field.NumberComboboxField
						label="Délka"
						options={snowboardBootLengthOptions}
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
				name="isBoa"
				children={(field) => <field.CheckboxField label="BOA systém:" />}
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
						label={isEdit ? 'Uložit změny' : 'Vytvoři botu'}
						onClick={() => form.handleSubmit({ submitAction: 'close' })}
					/>
				</form.AppForm>
			</div>
		</form>
	)
}
