import type { inferOutput } from '@trpc/tanstack-react-query'
import type { trpc } from '~/lib/trpc'

/** A single snowboard row as returned by `equipment.snowboard.list`. */
export type SnowboardListItem = inferOutput<
	typeof trpc.equipment.snowboard.list
>['snowboards'][number]

/**
 * What the edit form needs: the snowboard row without its `equipmentItem`. Narrower
 * than `SnowboardListItem`, so the equipment detail can open the form with the row it
 * already has.
 */
export type SnowboardFormValues = Omit<SnowboardListItem, 'equipmentItem'>
