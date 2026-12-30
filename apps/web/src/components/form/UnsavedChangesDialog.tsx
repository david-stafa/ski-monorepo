import { Button } from '@ski-blazek/ui/components/button'
import {
	Dialog,
	DialogContent,
	DialogDescription,
	DialogFooter,
	DialogHeader,
	DialogTitle,
} from '@ski-blazek/ui/components/dialog'
import { useBlocker } from '@tanstack/react-router'
import { LoaderIcon } from 'lucide-react'
import { useRef } from 'react'

type UnsavedChangesDialogProps = {
	/**
	 * A function because it has to be answered at the moment of leaving: a
	 * successful save navigates away before the form re-renders.
	 */
	hasUnsavedChanges: () => boolean
	title: string
	description: string
	/** Also true for a save started from the form itself. */
	isSaving: boolean
	/** Resolves to whether it was saved; if not, the user stays on the form. */
	onSave: () => Promise<boolean>
}

/**
 * Asks before leaving the page while a form has unsaved changes. Closing or
 * reloading the tab gets the browser's own prompt, which can't be restyled.
 */
export const UnsavedChangesDialog = ({
	hasUnsavedChanges,
	title,
	description,
	isSaving,
	onSave,
}: UnsavedChangesDialogProps) => {
	// discarding comes first, so Enter has to be pointed at saving
	const saveRef = useRef<HTMLButtonElement>(null)
	const blocker = useBlocker({
		// only search params changing keeps the form, and what's in it, on screen
		shouldBlockFn: ({ current, next }) => current.pathname !== next.pathname && hasUnsavedChanges(),
		enableBeforeUnload: hasUnsavedChanges,
		withResolver: true,
	})

	// pressing Back during a save replaces the blocked navigation, and the save
	// has to answer the new one
	const latestBlocker = useRef(blocker)
	latestBlocker.current = blocker

	const stay = () => latestBlocker.current.reset?.()
	const leave = () => latestBlocker.current.proceed?.()

	const saveAndLeave = async () => {
		if (await onSave()) leave()
		else stay()
	}

	return (
		<Dialog
			open={blocker.status === 'blocked'}
			onOpenChange={(open) => {
				if (!open && !isSaving) stay()
			}}
		>
			<DialogContent initialFocus={saveRef} showCloseButton={false}>
				<DialogHeader>
					<DialogTitle>{title}</DialogTitle>
					<DialogDescription>{description}</DialogDescription>
				</DialogHeader>
				<DialogFooter>
					{/* apart from the other two, so it isn't clicked by mistake */}
					<Button
						variant="ghost"
						className="text-destructive hover:text-destructive sm:mr-auto"
						disabled={isSaving}
						onClick={leave}
					>
						Zahodit změny
					</Button>
					<Button variant="outline" disabled={isSaving} onClick={stay}>
						Zůstat
					</Button>
					<Button ref={saveRef} disabled={isSaving} onClick={saveAndLeave}>
						{isSaving && <LoaderIcon className="animate-spin" />}
						Uložit a odejít
					</Button>
				</DialogFooter>
			</DialogContent>
		</Dialog>
	)
}
