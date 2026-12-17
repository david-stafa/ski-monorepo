import type { inferOutput } from '@trpc/tanstack-react-query'
import type { trpc } from '~/lib/trpc'

export type SkiBootListItem = inferOutput<typeof trpc.equipment.skiBoot.list>['skiBoots'][number]

/**
 * What the edit form needs: the skiBoot row without its `equipmentItem`. Narrower
 * than `SkiBootListItem`, so the equipment detail can open the form with the row it
 * already has.
 */
export type SkiBootFormValues = Omit<SkiBootListItem, 'equipmentItem'>
