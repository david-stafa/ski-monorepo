import { Button } from '@ski-blazek/ui/components/button'
import { CircleCheckIcon } from 'lucide-react'
import { useFormContext } from '~/components/form/SharedFormFields'
import { formatArticleNumber } from '../helpers/formatArticleNumber'

type SubmitAction = 'close' | 'addAnother'

export type EquipmentFormMeta = { submitAction: SubmitAction | null }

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
	onSubmit: (submitAction: SubmitAction) => void
}) => {
	const form = useFormContext()
	return (
		<form.Subscribe selector={(state) => state.isSubmitting}>
			{(isSubmitting) => (
				<div className="flex flex-col gap-2 pt-2 sm:flex-row-reverse sm:justify-start">
					{/* Base UI's Button defaults to type="button", so submit is explicit.
					    Enter in a field clicks the first submit button in DOM order, so
					    the primary one comes first and flex-row-reverse puts it right. */}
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
								disabled={isSubmitting}
								onClick={() => onSubmit('addAnother')}
							>
								Vytvořit a přidat další
							</Button>
							<Button
								type="submit"
								size="lg"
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
