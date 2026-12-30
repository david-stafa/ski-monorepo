import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@ski-blazek/ui/components/dialog'
import { ArchiveIcon, CirclePlusIcon, Trash2Icon } from 'lucide-react'
import { ConfirmDialog } from '~/components/ui/ConfirmDialog'
import { EQUIPMENT_TEXTS } from '../helpers/equipmentTexts'
import { useDeleteItem, useRetireItem, useUnretireItem } from '../queries/equipmentQueries'
import type { EquipmentRow } from '../types'
import { EquipmentDialogItem } from './EquipmentDialogItem'
import { equipmentDialogClassName } from './EquipmentForm'
import { EquipmentTypeForm } from './EquipmentTypeForm'

export type EquipmentDialog = 'edit' | 'retire' | 'activate' | 'delete'

type EquipmentDialogsProps = {
	equipment: EquipmentRow
	openDialog: EquipmentDialog | null
	setOpenDialog: (dialog: EquipmentDialog | null) => void
	/** After a successful delete, e.g. to leave a detail page that no longer exists. */
	onDeleted?: () => void
}

/**
 * Everything the row menu and the detail page can open for one piece. Render it
 * outside the dropdown menu, so closing the menu doesn't unmount the dialogs.
 */
export const EquipmentDialogs = ({
	equipment,
	openDialog,
	setOpenDialog,
	onDeleted,
}: EquipmentDialogsProps) => {
	const texts = EQUIPMENT_TEXTS[equipment.type]
	const id = equipment.row.equipmentItemId

	const retireItem = useRetireItem(equipment.type)
	const activateItem = useUnretireItem(equipment.type)
	const deleteItem = useDeleteItem(equipment.type)

	const close = () => setOpenDialog(null)

	return (
		<>
			<Dialog open={openDialog === 'edit'} onOpenChange={close} disablePointerDismissal>
				<DialogContent className={equipmentDialogClassName}>
					<DialogHeader>
						<DialogTitle>{texts.editTitle}</DialogTitle>
					</DialogHeader>
					<EquipmentTypeForm {...equipment} close={close} />
				</DialogContent>
			</Dialog>

			<ConfirmDialog
				{...texts.retire}
				open={openDialog === 'retire'}
				onOpenChange={close}
				confirmIcon={<ArchiveIcon />}
				onConfirm={() => retireItem.mutate({ id })}
			>
				<EquipmentDialogItem equipment={equipment} />
			</ConfirmDialog>

			<ConfirmDialog
				{...texts.activate}
				open={openDialog === 'activate'}
				onOpenChange={close}
				confirmIcon={<CirclePlusIcon />}
				onConfirm={() => activateItem.mutate({ id })}
			>
				<EquipmentDialogItem equipment={equipment} />
			</ConfirmDialog>

			<ConfirmDialog
				{...texts.delete}
				open={openDialog === 'delete'}
				onOpenChange={close}
				confirmIcon={<Trash2Icon />}
				destructive
				onConfirm={() => deleteItem.mutate({ id }, { onSuccess: onDeleted })}
			>
				<EquipmentDialogItem equipment={equipment} />
			</ConfirmDialog>
		</>
	)
}
