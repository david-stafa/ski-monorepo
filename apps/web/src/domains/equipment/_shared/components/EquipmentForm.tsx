import { Button } from '@ski-blazek/ui/components/button'
import { useNavigate } from '@tanstack/react-router'
import { CircleCheckIcon } from 'lucide-react'
import { useFormContext } from '~/components/form/SharedFormFields'
import { formatArticleNumber } from '../helpers/formatArticleNumber'

/**
 * The pieces every create / edit equipment form shares (MY-116): the dialog
 * sizing, the footer buttons, the add-another notice and focus, and the jump
 * to the new item's detail. The fields
 * themselves stay in each `<Type>Form`, since they differ.
 */

export type EquipmentFormMeta = { submitAction: 'close' | 'addAnother' | null }

/** Wider than the default dialog so two fields fit on a row, and scrollable so
 * the footer stays reachable on a short phone screen. */
export const equipmentDialogClassName = 'max-h-[calc(100dvh-2rem)] overflow-y-auto sm:max-w-lg'

/** What every equipment `create` mutation returns about the new item. */
type CreatedItem = {
	equipmentItem: { id: string; articleGroup: number | null; articleNumber: number }
}

/** Moves focus to a field after "Vytvořit a přidat další", once the reset has
 * rendered. */
export const focusField = (name: string) =>
	requestAnimationFrame(() => document.getElementById(name)?.focus())

/** After "Vytvořit": opens the new item's detail, where its number is shown. */
export const useOpenCreatedItem = () => {
	const navigate = useNavigate()
	return (created: CreatedItem) =>
		navigate({ to: '/equipment/$equipmentId', params: { equipmentId: created.equipmentItem.id } })
}

/**
 * After "Vytvořit a přidat další": the number the last item got, read from the
 * create mutation's `data`, so it is always the number the server assigned.
 */
export const AddedItemNotice = ({ created }: { created: CreatedItem | undefined }) => (
	// Always rendered, so screen readers pick up the text when it appears.
	<div role="status">
		{created && (
			<div className="flex items-center gap-2 rounded-xl bg-success/10 px-3 py-2 text-sm font-medium text-foreground">
				<CircleCheckIcon className="size-4 shrink-0 text-success" aria-hidden="true" />
				<span>
					Přidáno pod číslem <strong>{formatArticleNumber(created.equipmentItem)}</strong>. Můžete
					zadat další kus.
				</span>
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
