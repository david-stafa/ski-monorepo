import { Badge } from '@ski-blazek/ui/components/badge'
import { PencilIcon, UserPlusIcon } from 'lucide-react'
import { countChanges } from '../helpers/getReservationEdits'

/** Marks an edited card in its header, so it can be found while scrolling. */
export const EditCountBadge = ({ count, isNew = false }: { count: number; isNew?: boolean }) => {
	if (isNew) {
		return (
			<Badge className="bg-success/15 text-foreground">
				<UserPlusIcon />
				Nová osoba
			</Badge>
		)
	}
	if (count === 0) return null
	return (
		<Badge className="bg-warning/15 text-foreground">
			<PencilIcon />
			{countChanges(count)}
		</Badge>
	)
}
