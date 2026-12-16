import type { inferOutput } from '@trpc/tanstack-react-query'
import type { trpc } from '~/lib/trpc'

/** A single ski row as returned by `equipment.ski.list`. */
export type SkiListItem = inferOutput<typeof trpc.equipment.ski.list>['skis'][number]

/**
 * What the edit form needs: the ski row without its `equipmentItem`. Narrower
 * than `SkiListItem`, so the equipment detail can open the form with the row it
 * already has.
 */
export type SkiFormValues = Omit<SkiListItem, 'equipmentItem'>
