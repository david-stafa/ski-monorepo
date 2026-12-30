import { EquipmentItemType } from '@ski-blazek/db/browser'
import { DeleteDialog } from '../../_shared/components/DeleteDialog'
import { useDeleteItem } from '../../_shared/queries/equipmentQueries'
import type { SkiBootListItem } from '../skiBoot.types'
import { SkiBootDialogDescription } from './SkiBootDialogDescription'

type DeleteSkiBootDialogProps = {
	open: boolean
	onOpenChange: (open: boolean) => void
	defaultValues: SkiBootListItem
	/** After a successful delete, e.g. to leave a detail page that no longer exists. */
	onDeleted?: () => void
}

export const DeleteSkiBootDialog = ({
	open,
	onOpenChange,
	defaultValues,
	onDeleted,
}: DeleteSkiBootDialogProps) => {
	const deleteSkiBoot = useDeleteItem(EquipmentItemType.SKI_BOOT)

	return (
		<DeleteDialog
			open={open}
			onOpenChange={onOpenChange}
			title="Smazat tyto lyžařské boty?"
			description="Smažou se natrvalo. Nejde to vzít zpět."
			confirmLabel="Smazat boty"
			onDelete={() =>
				deleteSkiBoot.mutate({ id: defaultValues.equipmentItemId }, { onSuccess: onDeleted })
			}
		>
			<SkiBootDialogDescription defaultValues={defaultValues} />
		</DeleteDialog>
	)
}
