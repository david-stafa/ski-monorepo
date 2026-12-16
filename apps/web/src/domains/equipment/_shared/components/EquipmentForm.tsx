import { Button } from '@ski-blazek/ui/components/button'
import { useFormContext } from '~/components/form/SharedFormFields'

/**
 * The pieces every create / edit equipment form shares (MY-116): the dialog
 * sizing, the footer buttons and the add-another focus. The fields
 * themselves stay in each `<Type>Form`, since they differ.
 */

export type EquipmentFormMeta = { submitAction: 'close' | 'addAnother' | null }

/** Wider than the default dialog so two fields fit on a row, and scrollable so
 * the footer stays reachable on a short phone screen. */
export const equipmentDialogClassName = 'max-h-[calc(100dvh-2rem)] overflow-y-auto sm:max-w-lg'

/**
 * Moves focus to a field after "Vytvořit a přidat další", once the reset has
 * rendered. The new item's number is shown by the create mutation's toast, so
 * it is visible whichever button was used.
 */
export const focusField = (name: string) =>
	requestAnimationFrame(() => document.getElementById(name)?.focus())

/**
 * Create: "Vytvořit a přidat další" is the primary action, since staff usually
 * enter several items in a row. Edit: a single "Uložit změny". Must sit inside
 * `<form.AppForm>`.
 */
export const EquipmentFormActions = ({
	isEdit,
	onSubmit,
}: {
	isEdit: boolean
	onSubmit: (submitAction: 'close' | 'addAnother') => void
}) => {
	const form = useFormContext()
	return (
		<form.Subscribe selector={(state) => state.isSubmitting}>
			{(isSubmitting) => (
				<div className="flex flex-col-reverse gap-2 pt-2 sm:flex-row sm:justify-end">
					{/* Base UI's Button defaults to type="button", so submit is explicit */}
					{isEdit ? (
						<Button
							type="submit"
							size="lg"
							disabled={isSubmitting}
							onClick={() => onSubmit('close')}
						>
							Uložit změny
						</Button>
					) : (
						<>
							<Button
								type="submit"
								size="lg"
								variant="outline"
								disabled={isSubmitting}
								onClick={() => onSubmit('close')}
							>
								Vytvořit
							</Button>
							<Button
								type="submit"
								size="lg"
								disabled={isSubmitting}
								onClick={() => onSubmit('addAnother')}
							>
								Vytvořit a přidat další
							</Button>
						</>
					)}
				</div>
			)}
		</form.Subscribe>
	)
}
