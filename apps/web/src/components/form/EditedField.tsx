import { cn } from '@ski-blazek/ui/lib/utils'
import { Undo2Icon } from 'lucide-react'

type EditedProps = {
	/** The saved value; undefined while the field still holds it. With a
	 * `blockedReason` it can't be put back, and the reason is shown instead. */
	original: { text: string; blockedReason?: string } | undefined
	onRevert: () => void
	children: React.ReactNode
}

// the control itself is tinted, not a box around it, so neighbours never touch
const EDITED_CONTROL = cn(
	'[&_:is([data-slot=input],[data-slot=textarea],[data-slot=select-trigger],[data-slot=input-group])]:bg-warning/12',
	'[&_:is([data-slot=input],[data-slot=textarea],[data-slot=select-trigger],[data-slot=input-group]):not(:focus-within,[aria-invalid=true])]:border-warning/70'
)

/** Wraps a form field. Once edited, tints it and shows the original value
 * below; clicking that line puts it back. */
export const EditedField = ({ original, onRevert, children }: EditedProps) => (
	<div className={cn('min-w-0', original && EDITED_CONTROL)}>
		{children}
		{/* always mounted, so the line slides open instead of making the page jump */}
		<div
			className={cn(
				'grid grid-rows-[0fr] transition-[grid-template-rows] duration-200 motion-reduce:transition-none',
				original && 'grid-rows-[1fr]'
			)}
		>
			<div className="@container min-w-0 overflow-hidden">
				{original && (
					<button
						type="button"
						onClick={onRevert}
						disabled={original.blockedReason !== undefined}
						title={original.blockedReason ? undefined : `Vrátit: ${original.text}`}
						className="group flex min-h-8 w-full cursor-pointer items-center gap-1.5 rounded-lg px-2 text-left text-xs text-muted-foreground outline-none hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring/50 focus-visible:ring-inset disabled:cursor-default disabled:hover:text-muted-foreground"
					>
						{!original.blockedReason && <Undo2Icon className="size-3.5 shrink-0" />}
						<span className="min-w-0 truncate">
							{/* no room for the word in the three narrow number fields on a phone */}
							<span className="@max-[8rem]:sr-only">Původně </span>
							<span className="font-medium text-foreground group-hover:underline group-disabled:no-underline">
								{original.text}
							</span>
							{original.blockedReason && ` · ${original.blockedReason}`}
						</span>
					</button>
				)}
			</div>
		</div>
	</div>
)

/** The same for a yes/no chip. The original can only be the opposite, so it
 * isn't spelled out. */
export const EditedToggle = ({ original, onRevert, children }: EditedProps) => (
	<div
		className={cn(
			'flex items-center gap-2 rounded-lg border px-3 py-2',
			original && 'border-warning/70 bg-warning/12'
		)}
	>
		{children}
		{original && (
			<button
				type="button"
				onClick={onRevert}
				title={`Původně ${original.text}, vrátit`}
				aria-label={`Původně ${original.text}, vrátit`}
				className="-my-1 -mr-2 flex size-8 cursor-pointer items-center justify-center rounded-full text-muted-foreground outline-none hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring/50"
			>
				<Undo2Icon className="size-3.5" />
			</button>
		)}
	</div>
)
