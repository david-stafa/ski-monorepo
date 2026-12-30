import { z } from 'zod'

/** The search params that pick how a list is sorted. */
type SortParams = { orderBy: z.ZodType; orderDirection: z.ZodType }

/**
 * A list's search params, where a link that sorts by a column that is gone
 * (`?orderBy=isVIP`) opens with the default sorting instead of an error. The
 * direction goes with it, since it belonged to that column.
 *
 * `inventory` is client-only: it turns on the stock check and never reaches
 * the API.
 */
export const equipmentSearchSchema = <T extends SortParams>(listSchema: z.ZodObject<T>) => {
	const searchSchema = listSchema.extend({ inventory: z.boolean().optional() })

	return searchSchema.catch(({ value }) =>
		searchSchema.parse({ ...(value as object), orderBy: undefined, orderDirection: undefined })
	)
}
