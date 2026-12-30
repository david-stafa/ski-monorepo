import { HistoryIcon } from 'lucide-react'
import { PropertyTag } from '~/components/ui/PropertyTag'

export const OldBadge = () => (
	<PropertyTag icon={<HistoryIcon className="text-muted-foreground" />}>Starší</PropertyTag>
)
