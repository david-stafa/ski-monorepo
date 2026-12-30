import { EquipmentItemType } from '@ski-blazek/db/browser'
import { DeleteDialog } from '../../_shared/components/DeleteDialog'
import { useDeleteItem } from '../../_shared/queries/equipmentQueries'
import type { SnowboardListItem } from '../snowboard.types'
import { SnowboardDialogDescription } from './SnowboardDialogDescription'

type DeleteSnowboardDialogProps = {
	open: boolean
	onOpenChange: (open: boolean) => void
	defaultValues: SnowboardListItem
	/** After a successful delete, e.g. to leave a detail page that no longer exists. */
	onDeleted?: () => void
}

export const DeleteSnowboardDialog = ({
	open,
	onOpenChange,
	defaultValues,
	onDeleted,
}: DeleteSnowboardDialogProps) => {
	const deleteSnowboard = useDeleteItem(EquipmentItemType.SNOWBOARD)

	return (
		<DeleteDialog
			open={open}
			onOpenChange={onOpenChange}
			title="Smazat tento snowboard?"
			description="Smaže se natrvalo. Nejde to vzít zpět."
			confirmLabel="Smazat snowboard"
			onDelete={() =>
				deleteSnowboard.mutate({ id: defaultValues.equipmentItemId }, { onSuccess: onDeleted })
			}
		>
			<SnowboardDialogDescription defaultValues={defaultValues} />
		</DeleteDialog>
	)
}
