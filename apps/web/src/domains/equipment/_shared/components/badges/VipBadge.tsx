import { Badge } from '@ski-blazek/ui/components/badge'
import { StarIcon } from 'lucide-react'

export const VipBadge = () => {
	return (
		<Badge variant="outline">
			<StarIcon className="text-amber-700 dark:text-amber-400" />
			VIP
		</Badge>
	)
}
