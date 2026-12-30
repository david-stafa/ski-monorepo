import { Gender } from '@ski-blazek/db/browser'
import { Badge } from '@ski-blazek/ui/components/badge'
import { CircleSmallIcon, MarsIcon, VenusIcon } from 'lucide-react'

export const GenderBadge = ({
	gender,
	isKid = false,
}: {
	gender: Gender | null
	isKid?: boolean
}) => {
	if (gender === Gender.MALE) {
		return (
			<Badge variant="outline">
				<MarsIcon className="text-blue-600 dark:text-blue-400" />
				{isKid ? 'Klučičí' : 'Pánské'}
			</Badge>
		)
	} else if (gender === Gender.FEMALE) {
		return (
			<Badge variant="outline">
				<VenusIcon className="text-pink-600 dark:text-pink-400" />
				{isKid ? 'Dívčí' : 'Dámské'}
			</Badge>
		)
	} else {
		return (
			<Badge variant="outline">
				<CircleSmallIcon className="text-muted-foreground" />
				Unisex
			</Badge>
		)
	}
}
