import type { inferOutput } from '@trpc/tanstack-react-query'
import type { trpc } from '~/lib/trpc'

/** A single helmet row as returned by `equipment.helmet.list`. */
export type HelmetListItem = inferOutput<typeof trpc.equipment.helmet.list>['helmets'][number]

/**
 * What the edit form needs: the helmet row without its `equipmentItem`. Narrower
 * than `HelmetListItem`, so the equipment detail can open the form with the row it
 * already has.
 */
export type HelmetFormValues = Omit<HelmetListItem, 'equipmentItem'>
