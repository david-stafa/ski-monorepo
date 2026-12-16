import type { AvailableItem } from '~/domains/equipment/_shared/types'
import { formatCircumference, helmetSizeLabel } from '~/domains/equipment/helmet/helmetOptions'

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
