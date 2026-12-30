import type { ReactNode } from 'react'

/** What staff look a piece up by in the store: the length of skis and
 * snowboards, the number stickered on boots and helmets. */
export const IdentityTag = ({ children }: { children: ReactNode }) => (
	<span className="inline-block rounded-md bg-muted px-2 py-1 font-medium tracking-wide">
		{children}
	</span>
)
