import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@ski-blazek/ui/components/dialog'
import { equipmentDialogClassName } from '../../_shared/components/EquipmentForm'
import type { SkiFormValues } from '../ski.types'
import { SkiForm } from './SkiForm'

type EditSkiDialogProps = {
	open: boolean
	onOpenChange: (open: boolean) => void
	defaultValues?: SkiFormValues
}

export const EditSkiDialog = ({ open, onOpenChange, defaultValues }: EditSkiDialogProps) => {
	return (
		<Dialog open={open} onOpenChange={onOpenChange} disablePointerDismissal>
			<DialogContent className={equipmentDialogClassName}>
				<DialogHeader>
					<DialogTitle>Upravit lyže</DialogTitle>
				</DialogHeader>
				<SkiForm close={() => onOpenChange(false)} defaultValues={defaultValues} />
			</DialogContent>
		</Dialog>
	)
}
