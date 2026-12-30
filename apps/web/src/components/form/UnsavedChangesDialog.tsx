import { Button } from '@ski-blazek/ui/components/button'
import {
	Dialog,
	DialogContent,
	DialogDescription,
	DialogHeader,
	DialogTitle,
} from '@ski-blazek/ui/components/dialog'
import { useBlocker } from '@tanstack/react-router'
import { LoaderIcon, PencilIcon } from 'lucide-react'
import { useRef } from 'react'

type UnsavedChangesDialogProps = {
	/**
	 * A function because it has to be answered at the moment of leaving: a
	 * successful save navigates away before the form re-renders.
	 */
	hasUnsavedChanges: () => boolean
	title: string
	description: string
	saveLabel: string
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
	saveLabel,
	isSaving,
	onSave,
}: UnsavedChangesDialogProps) => {
	// the first button is the red one, so Enter has to be pointed at saving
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
			<DialogContent
				initialFocus={saveRef}
				showCloseButton={false}
				className="gap-7 sm:gap-8 sm:p-8"
			>
				<div className="flex items-center gap-3 sm:gap-4">
					<span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-warning/15 sm:size-12">
						<PencilIcon className="size-5" />
					</span>
					<DialogHeader className="min-w-0 gap-1.5">
						<DialogTitle className="text-base leading-snug sm:text-lg sm:leading-snug">
							{title}
						</DialogTitle>
						<DialogDescription>{description}</DialogDescription>
					</DialogHeader>
				</div>

				<div className="grid grid-cols-2 gap-3">
					<Button
						size="lg"
						variant="destructive"
						className="h-11"
						disabled={isSaving}
						onClick={leave}
					>
						Zahodit
					</Button>
					{/* one word each: half a phone dialog has no room for more */}
					<Button size="lg" variant="outline" className="h-11" disabled={isSaving} onClick={stay}>
						Zůstat
					</Button>
					<Button
						ref={saveRef}
						size="lg"
						className="col-span-2 h-11"
						disabled={isSaving}
						onClick={saveAndLeave}
					>
						{isSaving && <LoaderIcon className="animate-spin" />}
						{saveLabel}
					</Button>
				</div>
			</DialogContent>
		</Dialog>
	)
}
