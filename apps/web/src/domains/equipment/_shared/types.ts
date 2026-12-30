import type { Outputs } from '~/lib/trpc'
import type { HelmetListItem } from '../helmet/helmet.types'
import type { SkiListItem } from '../ski/ski.types'
import type { SkiBootListItem } from '../skiBoot/skiBoot.types'
import type { SnowboardListItem } from '../snowboard/snowboard.types'
import type { SnowboardBootListItem } from '../snowboardBoot/snowboardBoot.types'

export type AvailableItem = Outputs['equipment']['equipmentItem']['findAvailable'][number]

/**
 * EquipmentItem is common-table-inheritance, so Prisma types all five detail
 * relations as nullable even though exactly one is filled. Each option
 * component takes its own detail row already narrowed — the dispatcher does the
 * null check once, in the same place it reads `type`.
 */
export type SkiDetail = NonNullable<AvailableItem['ski']>
export type SnowboardDetail = NonNullable<AvailableItem['snowboard']>
export type SkiBootDetail = NonNullable<AvailableItem['skiBoot']>
export type SnowboardBootDetail = NonNullable<AvailableItem['snowboardBoot']>
export type HelmetDetail = NonNullable<AvailableItem['helmet']>

/** A row of any equipment list. Checking `type` tells TypeScript which one. */
export type EquipmentRow =
	| { type: 'SKI'; row: SkiListItem }
	| { type: 'SKI_BOOT'; row: SkiBootListItem }
	| { type: 'SNOWBOARD'; row: SnowboardListItem }
	| { type: 'SNOWBOARD_BOOT'; row: SnowboardBootListItem }
	| { type: 'HELMET'; row: HelmetListItem }
