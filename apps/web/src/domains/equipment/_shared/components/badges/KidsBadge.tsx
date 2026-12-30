import { BabyIcon } from 'lucide-react'
import { PropertyTag } from '~/components/ui/PropertyTag'

export const KidsBadge = () => (
	<PropertyTag icon={<BabyIcon className="text-violet-600 dark:text-violet-400" />}>
		Dětské
	</PropertyTag>
)
