import { EquipmentItemType } from '@ski-blazek/db/browser'
import { DeleteDialog } from '../../_shared/components/DeleteDialog'
import { useDeleteItem } from '../../_shared/queries/equipmentQueries'
import type { HelmetListItem } from '../helmet.types'
import { HelmetDialogDescription } from './HelmetDialogDescription'

type DeleteHelmetDialogProps = {
	open: boolean
	onOpenChange: (open: boolean) => void
	defaultValues: HelmetListItem
	/** After a successful delete, e.g. to leave a detail page that no longer exists. */
	onDeleted?: () => void
}

export const DeleteHelmetDialog = ({
	open,
	onOpenChange,
	defaultValues,
	onDeleted,
}: DeleteHelmetDialogProps) => {
	const deleteHelmet = useDeleteItem(EquipmentItemType.HELMET)

	return (
		<DeleteDialog
			open={open}
			onOpenChange={onOpenChange}
			title="Smazat tuto helmu?"
			description="Smaže se natrvalo. Nejde to vzít zpět."
			confirmLabel="Smazat helmu"
			onDelete={() =>
				deleteHelmet.mutate({ id: defaultValues.equipmentItemId }, { onSuccess: onDeleted })
			}
		>
			<HelmetDialogDescription defaultValues={defaultValues} />
		</DeleteDialog>
	)
}
