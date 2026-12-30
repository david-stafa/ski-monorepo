import { cn } from '@ski-blazek/ui/lib/utils'
import type { ReactNode } from 'react'

type CompactRowProps = {
	/** A link or button as the direct child opens the item, wherever the row is
	 * tapped. */
	title: ReactNode
	/** On the right of the title, e.g. a status. */
	badge?: ReactNode
	/** The "Další akce" button. */
	menu?: ReactNode
	/** On the left of everything, e.g. a checkbox. */
	lead?: ReactNode
	/** The lines under the title. */
	children?: ReactNode
	className?: string
}

/** One item of a list on a phone, where a table row would not fit. Belongs in a
 * `CompactList`. */
export const CompactRow = ({ title, badge, menu, lead, children, className }: CompactRowProps) => (
	<li
		className={cn(
			'relative isolate flex gap-3 p-3 transition-colors has-aria-expanded:bg-muted/50',
			className
		)}
	>
		{lead && (
			// above the title's tap area, which covers the row
			<div className="z-10 flex h-7 shrink-0 items-center [&_[role=checkbox]]:after:-inset-3">
				{lead}
			</div>
		)}
		<div className="flex min-w-0 flex-1 flex-col gap-1 text-sm">
			<div className="flex h-7 items-center gap-2">
				{/* the invisible `after` stretches the link or button over the whole row */}
				<div className="flex min-w-0 flex-1 [&>a]:after:absolute [&>a]:after:inset-0 [&>button]:after:absolute [&>button]:after:inset-0">
					{title}
				</div>
				{badge}
				{menu && (
					// a 36px button that reacts to taps on 44px
					<div className="z-10 -mr-2 -ml-1 [&_button]:relative [&_button]:size-9 [&_button]:after:absolute [&_button]:after:-inset-1">
						{menu}
					</div>
				)}
			</div>
			{children}
		</div>
	</li>
)

export const CompactList = ({ children }: { children: ReactNode }) => (
	<ul className="divide-y">{children}</ul>
)
