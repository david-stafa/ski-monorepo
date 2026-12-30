import type { EquipmentItemType } from '@ski-blazek/db/browser'

/** The list page each type of equipment belongs to. */
export const EQUIPMENT_LISTS = {
	SKI: { to: '/equipment/ski', label: 'Lyže' },
	SKI_BOOT: { to: '/equipment/ski-boot', label: 'Lyžařské boty' },
	SNOWBOARD: { to: '/equipment/snowboard', label: 'Snowboardy' },
	SNOWBOARD_BOOT: { to: '/equipment/snowboard-boot', label: 'Snowboardové boty' },
	HELMET: { to: '/equipment/helmet', label: 'Helmy' },
} as const satisfies Record<EquipmentItemType, { to: string; label: string }>
