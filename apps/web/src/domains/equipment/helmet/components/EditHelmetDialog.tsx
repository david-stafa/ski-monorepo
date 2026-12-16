import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@ski-blazek/ui/components/dialog'
import { equipmentDialogClassName } from '../../_shared/components/EquipmentForm'
import type { HelmetListItem } from '../helmet.types'
import { HelmetForm } from './HelmetForm'

type EditHelmetDialogProps = {
	open: boolean
	onOpenChange: (open: boolean) => void
	defaultValues: HelmetListItem
}

export const EditHelmetDialog = ({ open, onOpenChange, defaultValues }: EditHelmetDialogProps) => {
	return (
		<Dialog open={open} onOpenChange={onOpenChange}>
			<DialogContent className={equipmentDialogClassName}>
				<DialogHeader>
					<DialogTitle>Upravit helmu</DialogTitle>
				</DialogHeader>
				<HelmetForm close={() => onOpenChange(false)} defaultValues={defaultValues} />
			</DialogContent>
		</Dialog>
	)
}
