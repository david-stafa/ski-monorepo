import { Link } from '@tanstack/react-router'
import type { ReactNode } from 'react'

type EquipmentLinkProps = {
	equipmentItemId: string
	children: ReactNode
}

/** The real link in a clickable equipment row. The keyboard and "open in a new
 * tab" need one; a click on the row alone gives neither. */
export const EquipmentLink = ({ equipmentItemId, children }: EquipmentLinkProps) => (
	<Link
		to="/equipment/$equipmentId"
		params={{ equipmentId: equipmentItemId }}
		// or the row would open it a second time
		onClick={(event) => event.stopPropagation()}
	>
		{children}
	</Link>
)
