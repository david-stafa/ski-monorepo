import { CircleDotIcon } from 'lucide-react'
import { PropertyTag } from '~/components/ui/PropertyTag'

export const BoaBadge = () => (
	<PropertyTag icon={<CircleDotIcon className="text-teal-600 dark:text-teal-400" />}>
		BOA
	</PropertyTag>
)
