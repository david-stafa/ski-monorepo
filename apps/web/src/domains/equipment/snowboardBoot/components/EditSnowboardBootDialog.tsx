import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@ski-blazek/ui/components/dialog'
import { equipmentDialogClassName } from '../../_shared/components/EquipmentForm'
import type { SnowboardBootFormValues } from '../snowboardBoot.types'
import { SnowboardBootForm } from './SnowboardBootForm'

type EditSnowboardBootDialogProps = {
	open: boolean
	onOpenChange: (open: boolean) => void
	defaultValues?: SnowboardBootFormValues
}

export const EditSnowboardBootDialog = ({
	open,
	onOpenChange,
	defaultValues,
}: EditSnowboardBootDialogProps) => {
	return (
		<Dialog open={open} onOpenChange={onOpenChange} disablePointerDismissal>
			<DialogContent className={equipmentDialogClassName}>
				<DialogHeader>
					<DialogTitle>Upravit snowboardovou botu</DialogTitle>
				</DialogHeader>
				<SnowboardBootForm close={() => onOpenChange(false)} defaultValues={defaultValues} />
			</DialogContent>
		</Dialog>
	)
}
