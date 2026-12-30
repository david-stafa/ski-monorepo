import type { AvailableItem, EquipmentRow } from '../types'

/**
 * An equipment item as a row of its list. The API sends an item with five
 * details of which exactly one is filled, so null never happens in practice.
 */
export const toEquipmentRow = (equipmentItem: AvailableItem): EquipmentRow | null => {
	const { ski, skiBoot, snowboard, snowboardBoot, helmet } = equipmentItem

	if (ski) return { type: 'SKI', row: { ...ski, equipmentItem } }
	if (skiBoot) return { type: 'SKI_BOOT', row: { ...skiBoot, equipmentItem } }
	if (snowboard) return { type: 'SNOWBOARD', row: { ...snowboard, equipmentItem } }
	if (snowboardBoot) return { type: 'SNOWBOARD_BOOT', row: { ...snowboardBoot, equipmentItem } }
	if (helmet) return { type: 'HELMET', row: { ...helmet, equipmentItem } }
	return null
}
