import { EquipmentItemType } from '@ski-blazek/db/browser'
import { DeleteDialog } from '../../_shared/components/DeleteDialog'
import { useDeleteItem } from '../../_shared/queries/equipmentQueries'
import type { SkiListItem } from '../ski.types'
import { SkiDialogDescription } from './SkiDialogDescription'

type DeleteSkiDialogProps = {
	open: boolean
	onOpenChange: (open: boolean) => void
	defaultValues: SkiListItem
	/** After a successful delete, e.g. to leave a detail page that no longer exists. */
	onDeleted?: () => void
}

export const DeleteSkiDialog = ({
	open,
	onOpenChange,
	defaultValues,
	onDeleted,
}: DeleteSkiDialogProps) => {
	const deleteSki = useDeleteItem(EquipmentItemType.SKI)

	return (
		<DeleteDialog
			open={open}
			onOpenChange={onOpenChange}
			title="Smazat tyto lyže?"
			description="Smažou se natrvalo. Nejde to vzít zpět."
			confirmLabel="Smazat lyže"
			onDelete={() =>
				deleteSki.mutate({ id: defaultValues.equipmentItemId }, { onSuccess: onDeleted })
			}
		>
			<SkiDialogDescription defaultValues={defaultValues} />
		</DeleteDialog>
	)
}
