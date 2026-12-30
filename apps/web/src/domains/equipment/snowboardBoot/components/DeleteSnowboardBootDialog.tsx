import { EquipmentItemType } from '@ski-blazek/db/browser'
import { DeleteDialog } from '../../_shared/components/DeleteDialog'
import { useDeleteItem } from '../../_shared/queries/equipmentQueries'
import type { SnowboardBootListItem } from '../snowboardBoot.types'
import { SnowboardBootDialogDescription } from './SnowboardBootDialogDescription'

type DeleteSnowboardBootDialogProps = {
	open: boolean
	onOpenChange: (open: boolean) => void
	defaultValues: SnowboardBootListItem
	/** After a successful delete, e.g. to leave a detail page that no longer exists. */
	onDeleted?: () => void
}

export const DeleteSnowboardBootDialog = ({
	open,
	onOpenChange,
	defaultValues,
	onDeleted,
}: DeleteSnowboardBootDialogProps) => {
	const deleteSnowboardBoot = useDeleteItem(EquipmentItemType.SNOWBOARD_BOOT)

	return (
		<DeleteDialog
			open={open}
			onOpenChange={onOpenChange}
			title="Smazat tyto snowboardové boty?"
			description="Smažou se natrvalo. Nejde to vzít zpět."
			confirmLabel="Smazat boty"
			onDelete={() =>
				deleteSnowboardBoot.mutate({ id: defaultValues.equipmentItemId }, { onSuccess: onDeleted })
			}
		>
			<SnowboardBootDialogDescription defaultValues={defaultValues} />
		</DeleteDialog>
	)
}
