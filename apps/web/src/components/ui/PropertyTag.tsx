import { Badge } from '@ski-blazek/ui/components/badge'
import type { ReactNode } from 'react'

type PropertyTagProps = {
	/** Carries the only colour. A filled badge is for statuses and flags. */
	icon?: ReactNode
	children: ReactNode
}

/** A fact about something, such as "VIP" or "156 cm". It never asks staff to
 * do anything, so it stays neutral. */
export const PropertyTag = ({ icon, children }: PropertyTagProps) => (
	<Badge variant="outline" className="tabular-nums">
		{icon}
		{children}
	</Badge>
)
