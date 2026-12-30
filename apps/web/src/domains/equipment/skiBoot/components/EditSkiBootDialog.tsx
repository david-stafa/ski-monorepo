import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@ski-blazek/ui/components/dialog'
import { equipmentDialogClassName } from '../../_shared/components/EquipmentForm'
import type { SkiBootFormValues } from '../skiBoot.types'
import { SkiBootForm } from './SkiBootForm'

type EditSkiBootDialogProps = {
	open: boolean
	onOpenChange: (open: boolean) => void
	defaultValues?: SkiBootFormValues
}

export const EditSkiBootDialog = ({
	open,
	onOpenChange,
	defaultValues,
}: EditSkiBootDialogProps) => {
	return (
		<Dialog open={open} onOpenChange={onOpenChange} disablePointerDismissal>
			<DialogContent className={equipmentDialogClassName}>
				<DialogHeader>
					<DialogTitle>Upravit lyžařskou botu</DialogTitle>
				</DialogHeader>
				<SkiBootForm close={() => onOpenChange(false)} defaultValues={defaultValues} />
			</DialogContent>
		</Dialog>
	)
}
