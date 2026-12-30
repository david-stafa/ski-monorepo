import { StarIcon } from 'lucide-react'
import { PropertyTag } from '~/components/ui/PropertyTag'

export const VipBadge = () => (
	<PropertyTag icon={<StarIcon className="text-amber-700 dark:text-amber-400" />}>VIP</PropertyTag>
)
