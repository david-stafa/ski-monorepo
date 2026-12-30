import { Trash2Icon } from 'lucide-react'
import { ConfirmDialog } from '~/components/ui/ConfirmDialog'

type DeleteDialogProps = React.PropsWithChildren & {
	open: boolean
	onOpenChange: (open: boolean) => void
	title: string
	description: string
	confirmLabel: string
	onDelete: () => void
}

export const DeleteDialog = ({ onDelete, children, ...props }: DeleteDialogProps) => (
	<ConfirmDialog {...props} confirmIcon={<Trash2Icon />} destructive onConfirm={onDelete}>
		{children}
	</ConfirmDialog>
)
