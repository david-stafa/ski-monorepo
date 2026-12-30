import { CirclePlusIcon } from 'lucide-react'
import { ConfirmDialog } from '~/components/ui/ConfirmDialog'

type ActivateDialogProps = React.PropsWithChildren & {
	open: boolean
	onOpenChange: (open: boolean) => void
	title: string
	description: string
	confirmLabel: string
	onActivate: () => void
}

export const ActivateDialog = ({ onActivate, children, ...props }: ActivateDialogProps) => (
	<ConfirmDialog {...props} confirmIcon={<CirclePlusIcon />} onConfirm={onActivate}>
		{children}
	</ConfirmDialog>
)
