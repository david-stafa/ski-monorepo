import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@ski-blazek/ui/components/dialog'
import { equipmentDialogClassName } from '../../_shared/components/EquipmentForm'
import type { SnowboardFormValues } from '../snowboard.types'
import { SnowboardForm } from './SnowboardForm'

type EditSnowboardDialogProps = {
	open: boolean
	onOpenChange: (open: boolean) => void
	defaultValues?: SnowboardFormValues
}

export const EditSnowboardDialog = ({
	open,
	onOpenChange,
	defaultValues,
}: EditSnowboardDialogProps) => {
	return (
		<Dialog open={open} onOpenChange={onOpenChange} disablePointerDismissal>
			<DialogContent className={equipmentDialogClassName}>
				<DialogHeader>
					<DialogTitle>Upravit snowboard</DialogTitle>
				</DialogHeader>
				<SnowboardForm close={() => onOpenChange(false)} defaultValues={defaultValues} />
			</DialogContent>
		</Dialog>
	)
}
