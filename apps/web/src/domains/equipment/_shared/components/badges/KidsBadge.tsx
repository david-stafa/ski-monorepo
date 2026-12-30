import { Badge } from '@ski-blazek/ui/components/badge'
import { BabyIcon } from 'lucide-react'

export const KidsBadge = () => {
	return (
		<Badge variant="outline">
			<BabyIcon className="text-violet-600 dark:text-violet-400" />
			Dětské
		</Badge>
	)
}
