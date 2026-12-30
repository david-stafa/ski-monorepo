import type { AvailableItem } from '~/domains/equipment/_shared/types'

/** Brand and model of any equipment item, whatever its type. */
export const EquipmentItemName = ({ item }: { item: AvailableItem }) => {
	// Exactly one detail row is filled (see `types.ts`), and every type has
	// a brand and a model, so whichever one is there will do.
	const detail = item.ski ?? item.snowboard ?? item.skiBoot ?? item.snowboardBoot ?? item.helmet
	if (!detail) return null

	return (
		<span className="min-w-0 wrap-break-word md:truncate">
			<span className="text-base font-medium">{detail.brand}</span>
			{detail.model && <span className="ml-2 text-muted-foreground">{detail.model}</span>}
		</span>
	)
}
