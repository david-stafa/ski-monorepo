import { ArchiveIcon } from 'lucide-react'
import { ConfirmDialog } from '~/components/ui/ConfirmDialog'

type RetireDialogProps = React.PropsWithChildren & {
	open: boolean
	onOpenChange: (open: boolean) => void
	title: string
	description: string
	confirmLabel: string
	onRetire: () => void
}

export const RetireDialog = ({ onRetire, children, ...props }: RetireDialogProps) => (
	<ConfirmDialog {...props} confirmIcon={<ArchiveIcon />} onConfirm={onRetire}>
		{children}
	</ConfirmDialog>
)
