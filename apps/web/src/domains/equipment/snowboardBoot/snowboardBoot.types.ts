import type { inferOutput } from '@trpc/tanstack-react-query'
import type { trpc } from '~/lib/trpc'

/** A single snowboard boot row as returned by `equipment.snowboardBoot.list`. */
export type SnowboardBootListItem = inferOutput<
	typeof trpc.equipment.snowboardBoot.list
>['snowboardBoots'][number]

/**
 * What the edit form needs: the snowboardBoot row without its `equipmentItem`. Narrower
 * than `SnowboardBootListItem`, so the equipment detail can open the form with the row it
 * already has.
 */
export type SnowboardBootFormValues = Omit<SnowboardBootListItem, 'equipmentItem'>
