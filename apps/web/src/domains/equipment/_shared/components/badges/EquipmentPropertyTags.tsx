import type { Gender } from '@ski-blazek/db/browser'
import { GenderBadge } from './GenderBadge'
import { KidsBadge } from './KidsBadge'
import { OldBadge } from './OldBadge'
import { VipBadge } from './VipBadge'

type EquipmentPropertyTagsProps = {
	/** Null is unisex, which most of the stock is, so it gets no tag. */
	gender: Gender | null
	/** Leave out the ones the type of equipment doesn't have. */
	isKids?: boolean
	isOld?: boolean
	isVIP?: boolean
	/** Shown when nothing applies. */
	fallback?: string | null
}

/** The "Vlastnosti" cell of an equipment list: only what applies to the piece. */
export const EquipmentPropertyTags = ({
	gender,
	isKids = false,
	isOld = false,
	isVIP = false,
	fallback = '—',
}: EquipmentPropertyTagsProps) => {
	if (!gender && !isKids && !isOld && !isVIP) return fallback

	return (
		<span className="flex flex-wrap gap-1 md:flex-nowrap">
			{gender && <GenderBadge gender={gender} isKid={isKids} />}
			{isKids && <KidsBadge />}
			{isOld && <OldBadge />}
			{isVIP && <VipBadge />}
		</span>
	)
}
