import type { EquipmentRow } from '../../types'
import { BoaBadge } from './BoaBadge'
import { GenderBadge } from './GenderBadge'
import { GogglesBadge } from './GogglesBadge'
import { KidsBadge } from './KidsBadge'
import { OldBadge } from './OldBadge'
import { VipBadge } from './VipBadge'

type EquipmentPropertyTagsProps = {
	equipment: EquipmentRow
	/** Shown when nothing applies. */
	fallback?: string | null
}

/** The "Vlastnosti" of a piece: only what applies to it. Unisex is most of the
 * stock, so it gets no tag. */
export const EquipmentPropertyTags = ({
	equipment: { row },
	fallback = null,
}: EquipmentPropertyTagsProps) => {
	// not every type has every property
	const isKids = 'isKids' in row && row.isKids
	const isOld = 'isOld' in row && row.isOld
	const isVIP = 'isVIP' in row && row.isVIP
	const isBoa = 'isBoa' in row && row.isBoa
	const hasGoggles = 'withIntegratedGoggles' in row && row.withIntegratedGoggles

	if (!row.gender && !isKids && !isOld && !isVIP && !isBoa && !hasGoggles) return fallback

	return (
		<span className="flex flex-wrap gap-1 md:flex-nowrap">
			{row.gender && <GenderBadge gender={row.gender} isKid={isKids} />}
			{isKids && <KidsBadge />}
			{isOld && <OldBadge />}
			{isVIP && <VipBadge />}
			{isBoa && <BoaBadge />}
			{hasGoggles && <GogglesBadge />}
		</span>
	)
}
