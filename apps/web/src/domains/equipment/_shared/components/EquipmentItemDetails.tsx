import { cn } from '@ski-blazek/ui/lib/utils'
import { Link } from '@tanstack/react-router'
import { EquipmentPropertyTags } from '~/domains/equipment/_shared/components/badges/EquipmentPropertyTags'
import { EquipmentSizeTags } from '~/domains/equipment/_shared/components/badges/EquipmentSizeTags'
import { IdentityTag } from '~/domains/equipment/_shared/components/badges/IdentityTag'
import { EquipmentItemName } from '~/domains/equipment/_shared/components/EquipmentItemName'
import { equipmentIdentity } from '~/domains/equipment/_shared/helpers/equipmentIdentity'
import { EQUIPMENT_TYPE_LABELS } from '~/domains/equipment/_shared/helpers/equipmentLabels'
import { toEquipmentRow } from '~/domains/equipment/_shared/helpers/toEquipmentRow'
import type { AvailableItem } from '~/domains/equipment/_shared/types'

type EquipmentItemDetailsProps = {
	item: AvailableItem
	/** Sits on the right of the first line. */
	aside: React.ReactNode
	/** Greys out the gear (not the aside). */
	muted?: boolean
	/** Strikes the length or number and name through, e.g. for cancelled gear. */
	struck?: boolean
	/** Makes the length or number and name a link to the item's page. Leave off
	 * inside a `<label>`, where a click should tick the checkbox instead. */
	linked?: boolean
}

/**
 * One piece of gear laid out the same everywhere it is listed: length or number
 * and name on the first line, its type and badges on the second.
 */
export const EquipmentItemDetails = ({
	item,
	aside,
	muted = false,
	struck = false,
	linked = false,
}: EquipmentItemDetailsProps) => {
	const equipment = toEquipmentRow(item)
	const nameClassName = cn(
		'flex min-w-0 flex-wrap items-center gap-x-2 gap-y-1',
		muted && 'opacity-60',
		struck && 'line-through'
	)
	const name = (
		<>
			{equipment && <IdentityTag>{equipmentIdentity(equipment)}</IdentityTag>}
			<EquipmentItemName item={item} />
		</>
	)

	return (
		<div className="flex w-full min-w-0 flex-col gap-2">
			{/* on a phone the aside goes below a name that leaves it no room */}
			<div className="flex flex-wrap items-start justify-between gap-x-3 gap-y-2 md:flex-nowrap md:items-center">
				{linked ? (
					<Link
						to="/equipment/$equipmentId"
						params={{ equipmentId: item.id }}
						className={cn(nameClassName, 'hover:underline')}
					>
						{name}
					</Link>
				) : (
					<div className={nameClassName}>{name}</div>
				)}
				<div className="ml-auto shrink-0">{aside}</div>
			</div>
			<div className={cn('flex flex-wrap items-center gap-x-2 gap-y-1', muted && 'opacity-60')}>
				<span className="text-sm text-muted-foreground">{EQUIPMENT_TYPE_LABELS[item.type]}</span>
				{equipment && (
					<>
						<EquipmentSizeTags equipment={equipment} />
						<EquipmentPropertyTags equipment={equipment} />
					</>
				)}
			</div>
		</div>
	)
}
