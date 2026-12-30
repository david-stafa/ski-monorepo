import { Gender } from '@ski-blazek/db/browser'
import { MarsIcon, VenusIcon } from 'lucide-react'
import { PropertyTag } from '~/components/ui/PropertyTag'

type GenderBadgeProps = {
	gender: Gender
	isKid?: boolean
}

export const GenderBadge = ({ gender, isKid = false }: GenderBadgeProps) => {
	if (gender === Gender.MALE) {
		return (
			<PropertyTag icon={<MarsIcon className="text-blue-600 dark:text-blue-400" />}>
				{isKid ? 'Klučičí' : 'Pánské'}
			</PropertyTag>
		)
	}

	return (
		<PropertyTag icon={<VenusIcon className="text-pink-600 dark:text-pink-400" />}>
			{isKid ? 'Dívčí' : 'Dámské'}
		</PropertyTag>
	)
}
