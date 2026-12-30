import { Button } from '@ski-blazek/ui/components/button'
import {
	Dialog,
	DialogClose,
	DialogContent,
	DialogDescription,
	DialogFooter,
	DialogHeader,
	DialogTitle,
} from '@ski-blazek/ui/components/dialog'
import type { ReactNode } from 'react'

type ConfirmDialogProps = {
	open: boolean
	onOpenChange: (open: boolean) => void
	title: string
	description: string
	/** Names the action, e.g. "Smazat lyže", so it reads right without the title. */
	confirmLabel: string
	confirmIcon: ReactNode
	/** Red button: only for what deletes or cancels something for good. */
	destructive?: boolean
	confirmDisabled?: boolean
	onConfirm: () => void
	/** What the question is about. */
	children?: ReactNode
}

/** The one shape of every "really?" question. */
export const ConfirmDialog = ({
	open,
	onOpenChange,
	title,
	description,
	confirmLabel,
	confirmIcon,
	destructive = false,
	confirmDisabled = false,
	onConfirm,
	children,
}: ConfirmDialogProps) => {
	const handleConfirm = () => {
		onConfirm()
		onOpenChange(false)
	}

	return (
		<Dialog open={open} onOpenChange={onOpenChange}>
			<DialogContent>
				<DialogHeader>
					<DialogTitle>{title}</DialogTitle>
					<DialogDescription>{description}</DialogDescription>
				</DialogHeader>
				{children}
				<DialogFooter>
					{/* "Zpět", never "Zrušit": that word also means cancelling a reservation */}
					<DialogClose render={<Button variant="outline" />}>Zpět</DialogClose>
					<Button
						variant={destructive ? 'destructive' : 'default'}
						disabled={confirmDisabled}
						onClick={handleConfirm}
					>
						{confirmIcon}
						{confirmLabel}
					</Button>
				</DialogFooter>
			</DialogContent>
		</Dialog>
	)
}
