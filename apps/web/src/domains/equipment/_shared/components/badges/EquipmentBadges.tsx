import { PropertyTag } from '~/components/ui/PropertyTag'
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
import { BoaBadge } from './BoaBadge'
import { GenderBadge } from './GenderBadge'
import { GogglesBadge } from './GogglesBadge'
import { KidsBadge } from './KidsBadge'
import { LengthBadge } from './LengthBadge'
import { OldBadge } from './OldBadge'
import { VipBadge } from './VipBadge'

/** The API's list rows come without these two. */
type WithoutTimestamps<T> = Omit<T, 'createdAt' | 'updatedAt'>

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

/** No length: it leads the row or the title these badges sit in. */
export const SkiBadges = ({ ski }: { ski: WithoutTimestamps<SkiDetail> }) => (
	<div className="flex flex-row gap-1">
		{ski.isKids && ski.length >= 140 && <KidsBadge />}
		{ski.gender === 'FEMALE' && (
			<GenderBadge gender="FEMALE" isKid={ski.isKids || ski.length < 140} />
		)}
		{ski.isOld && <OldBadge />}
		{ski.isVIP && <VipBadge />}
	</div>
)

/** No length, as in `SkiBadges`. */
export const SnowboardBadges = ({
	snowboard,
}: {
	snowboard: WithoutTimestamps<SnowboardDetail>
}) => (
	<div className="flex flex-row gap-1">
		{snowboard.gender === 'FEMALE' && <GenderBadge gender="FEMALE" />}
	</div>
)

/** Set where the size already stands on its own, like in the detail header. */
type HideSizeProp = { hideSize?: boolean }

export const SkiBootBadges = ({
	boot,
	hideSize,
}: { boot: WithoutTimestamps<SkiBootDetail> } & HideSizeProp) => (
	<div className="flex flex-row gap-1">
		{!hideSize && <LengthBadge length={boot.length} unit="mp" />}
		{boot.isKids && <KidsBadge />}
		{boot.gender === 'FEMALE' && <GenderBadge gender="FEMALE" isKid={boot.isKids} />}
	</div>
)

export const SnowboardBootBadges = ({
	boot,
	hideSize,
}: {
	boot: WithoutTimestamps<SnowboardBootDetail>
} & HideSizeProp) => (
	<div className="flex flex-row gap-1">
		{!hideSize && <LengthBadge length={boot.length} unit="mp" />}
		{boot.isBoa && <BoaBadge />}
		{boot.isKids && boot.length > 22 && <KidsBadge />}
		{boot.gender === 'FEMALE' && <GenderBadge gender="FEMALE" isKid={boot.isKids} />}
	</div>
)

export const HelmetBadges = ({
	helmet,
	hideSize,
}: {
	helmet: WithoutTimestamps<HelmetDetail>
} & HideSizeProp) => {
	// Both are optional until stocktaking fills them in, so the badge only
	// appears once the whole range is known.
	const hasCircumference = helmet.circumferenceMin !== null && helmet.circumferenceMax !== null
	// Without a size, the circumference is what `equipmentSize` shows instead
	const circumferenceIsTheSize = hasCircumference && !helmet.size

	return (
		<div className="flex flex-row gap-1">
			{helmet.size && !hideSize && <PropertyTag>{helmetSizeLabel(helmet.size)}</PropertyTag>}
			{hasCircumference && !(hideSize && circumferenceIsTheSize) && (
				<PropertyTag>
					{formatCircumference(helmet.circumferenceMin, helmet.circumferenceMax)}
				</PropertyTag>
			)}
			{helmet.withIntegratedGoggles && <GogglesBadge />}
			{helmet.gender === 'FEMALE' && <GenderBadge gender="FEMALE" />}
		</div>
	)
}

/** Everything but the size, which `equipmentSize` shows on its own. */
export const EquipmentFlagBadges = ({ item }: { item: AvailableItem }) => {
	if (item.ski) return <SkiBadges ski={item.ski} />
	if (item.snowboard) return <SnowboardBadges snowboard={item.snowboard} />
	if (item.skiBoot) return <SkiBootBadges boot={item.skiBoot} hideSize />
	if (item.snowboardBoot) {
		return <SnowboardBootBadges boot={item.snowboardBoot} hideSize />
	}
	if (item.helmet) return <HelmetBadges helmet={item.helmet} hideSize />
	return null
}
