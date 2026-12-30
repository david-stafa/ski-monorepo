import { Button } from '@ski-blazek/ui/components/button'
import { CircleCheckIcon } from 'lucide-react'
import type { ReactNode } from 'react'
import { useFormContext } from '~/components/form/SharedFormFields'

type SubmitAction = 'close' | 'addAnother'

export type EquipmentFormMeta = { submitAction: SubmitAction | null }

/** Wider than the default dialog so two fields fit on a row. */
export const equipmentDialogClassName = 'sm:max-w-lg'

/** Moves focus to a field after "Vytvořit a přidat další", once the reset has
 * rendered. */
export const focusField = (name: string) =>
	requestAnimationFrame(() => document.getElementById(name)?.focus())

/** After "Vytvořit a přidat další": says what was just added, so nobody has to
 * wonder whether the emptied form was saved. Empty until then. */
export const AddedItemNotice = ({ children }: { children: ReactNode }) => (
	// Always rendered, so screen readers pick up the text when it appears. The
	// negative margin takes back the form's gap while there is nothing in it.
	<div role="status" className="empty:-mb-4.5">
		{children && (
			<div className="flex items-center gap-2 rounded-xl bg-success/10 px-3 py-2 text-sm font-medium text-foreground">
				<CircleCheckIcon className="size-4 shrink-0 text-success" aria-hidden="true" />
				<span>{children} Můžete zadat další kus.</span>
			</div>
		)}
	</div>
)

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
	onSubmit: (submitAction: SubmitAction) => void
}) => {
	const form = useFormContext()
	return (
		<form.Subscribe selector={(state) => state.isSubmitting}>
			{(isSubmitting) => (
				<div className="-mx-5.5 flex flex-col gap-2 border-t px-5.5 pt-4 sm:flex-row-reverse sm:justify-start">
					{/* Base UI's Button defaults to type="button", so submit is explicit.
					    Enter in a field clicks the first submit button in DOM order, so
					    the primary one comes first and flex-row-reverse puts it right.
					    The negative margin takes the line to the dialog's edges. */}
					{isEdit ? (
						<Button type="submit" disabled={isSubmitting} onClick={() => onSubmit('close')}>
							Uložit změny
						</Button>
					) : (
						<>
							<Button type="submit" disabled={isSubmitting} onClick={() => onSubmit('addAnother')}>
								Vytvořit a přidat další
							</Button>
							<Button
								type="submit"
								variant="outline"
								disabled={isSubmitting}
								onClick={() => onSubmit('close')}
							>
								Vytvořit
							</Button>
						</>
					)}
				</div>
			)}
		</form.Subscribe>
	)
}
