import { Badge } from '@ski-blazek/ui/components/badge'
import { cn } from '@ski-blazek/ui/lib/utils'
import { formatArticleNumber } from '~/domains/equipment/_shared/helpers/formatArticleNumber'
import type {
	AvailableItem,
	HelmetDetail,
	SkiBootDetail,
	SkiDetail,
	SnowboardBootDetail,
	SnowboardDetail,
} from '~/domains/equipment/_shared/types'
import { formatCircumference, helmetSizeLabel } from '~/domains/equipment/helmet/helmetOptions'
import { GenderBadge } from './GenderBadge'
import { KidsBadge } from './KidsBadge'
import { LengthBadge } from './LengthBadge'
import { OldBadge } from './OldBadge'
import { VipBadge } from './VipBadge'

/** A detail row is missing, which the app cannot produce — see below. */
const ArticleOnly = ({ article }: { article: string }) => (
	<span className="tabular-nums">{article}</span>
)

export const EquipmentItemBadges = ({ item }: { item: AvailableItem }) => {
	const article = formatArticleNumber(item)

	switch (item.type) {
		case 'SKI':
			if (!item.ski) return <ArticleOnly article={article} />
			return <SkiBadges ski={item.ski} />

		case 'SNOWBOARD':
			if (!item.snowboard) return <ArticleOnly article={article} />
			return <SnowboardBadges snowboard={item.snowboard} />

		case 'SKI_BOOT':
			if (!item.skiBoot) return <ArticleOnly article={article} />
			return <SkiBootBadges boot={item.skiBoot} />

		case 'SNOWBOARD_BOOT':
			if (!item.snowboardBoot) return <ArticleOnly article={article} />
			return <SnowboardBootBadges boot={item.snowboardBoot} />

		case 'HELMET':
			if (!item.helmet) return <ArticleOnly article={article} />
			return <HelmetBadges helmet={item.helmet} />
	}
}

/** Set where the size already stands on its own, like the detail header's tile. */
type SizeOption = { hideSize?: boolean }

export const SkiBadges = ({
	ski,
	className,
	hideSize,
}: { ski: SkiDetail; className?: string } & SizeOption) => (
	<div className={cn('flex flex-row gap-1', className)}>
		{!hideSize && <LengthBadge length={ski.length} />}
		{ski.isKids && ski.length >= 140 && <KidsBadge />}
		{ski.gender === 'FEMALE' && (
			<GenderBadge gender="FEMALE" isKid={ski.isKids || ski.length < 140} />
		)}
		{ski.isOld && <OldBadge />}
		{ski.isVIP && <VipBadge />}
	</div>
)

export const SnowboardBadges = ({
	snowboard,
	className,
	hideSize,
}: {
	snowboard: SnowboardDetail
	className?: string
} & SizeOption) => (
	<div className={cn('flex flex-row gap-1', className)}>
		{!hideSize && <LengthBadge length={snowboard.length} />}
		{snowboard.gender === 'FEMALE' && <GenderBadge gender="FEMALE" />}
	</div>
)

export const SkiBootBadges = ({
	boot,
	className,
	hideSize,
}: { boot: SkiBootDetail; className?: string } & SizeOption) => (
	<div className={cn('flex flex-row gap-1', className)}>
		{!hideSize && <LengthBadge length={boot.length} unit="mp" />}
		{boot.isKids && <KidsBadge />}
		{boot.gender === 'FEMALE' && <GenderBadge gender="FEMALE" isKid={boot.isKids} />}
	</div>
)

export const SnowboardBootBadges = ({
	boot,
	className,
	hideSize,
}: {
	boot: SnowboardBootDetail
	className?: string
} & SizeOption) => (
	<div className={cn('flex flex-row gap-1', className)}>
		{!hideSize && <LengthBadge length={boot.length} unit="mp" />}
		{boot.isBoa && <Badge variant="outline">BOA</Badge>}
		{boot.isKids && boot.length > 22 && <KidsBadge />}
		{boot.gender === 'FEMALE' && <GenderBadge gender="FEMALE" isKid={boot.isKids} />}
	</div>
)

export const HelmetBadges = ({
	helmet,
	className,
	hideSize,
}: {
	helmet: HelmetDetail
	className?: string
} & SizeOption) => {
	// Both are optional until stocktaking fills them in, so the badge only
	// appears once the whole range is known.
	const hasCircumference = helmet.circumferenceMin !== null && helmet.circumferenceMax !== null

	return (
		<div className={cn('flex flex-row gap-1', className)}>
			{helmet.size && !hideSize && <Badge variant="outline">{helmetSizeLabel(helmet.size)}</Badge>}
			{/* Without a size, the circumference is what `equipmentSize` shows instead */}
			{hasCircumference && !(hideSize && !helmet.size) && (
				<Badge variant="outline">
					{formatCircumference(helmet.circumferenceMin, helmet.circumferenceMax)}
				</Badge>
			)}
			{helmet.withIntegratedGoggles && <Badge variant="outline">S brýlemi</Badge>}
			{helmet.gender === 'FEMALE' && <GenderBadge gender="FEMALE" />}
		</div>
	)
}

/**
 * The measurement a piece is picked by, for the detail header's tile. Null
 * only for a helmet nobody has measured yet.
 */
export const equipmentSize = (item: AvailableItem): { label: string; value: string } | null => {
	if (item.ski) return { label: 'Délka', value: `${item.ski.length} cm` }
	if (item.snowboard) return { label: 'Délka', value: `${item.snowboard.length} cm` }
	if (item.skiBoot) return { label: 'Velikost', value: `${item.skiBoot.length} mp` }
	if (item.snowboardBoot) return { label: 'Velikost', value: `${item.snowboardBoot.length} mp` }
	const helmet = item.helmet
	if (helmet?.size) return { label: 'Velikost', value: helmetSizeLabel(helmet.size) }
	if (helmet && helmet.circumferenceMin !== null && helmet.circumferenceMax !== null) {
		return {
			label: 'Obvod',
			value: formatCircumference(helmet.circumferenceMin, helmet.circumferenceMax),
		}
	}
	return null
}

/** Everything but the size, which `equipmentSize` shows on its own. */
export const EquipmentFlagBadges = ({
	item,
	className,
}: {
	item: AvailableItem
	className?: string
}) => {
	if (item.ski) return <SkiBadges ski={item.ski} className={className} hideSize />
	if (item.snowboard) {
		return <SnowboardBadges snowboard={item.snowboard} className={className} hideSize />
	}
	if (item.skiBoot) return <SkiBootBadges boot={item.skiBoot} className={className} hideSize />
	if (item.snowboardBoot) {
		return <SnowboardBootBadges boot={item.snowboardBoot} className={className} hideSize />
	}
	if (item.helmet) return <HelmetBadges helmet={item.helmet} className={className} hideSize />
	return null
}
