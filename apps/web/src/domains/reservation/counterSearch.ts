import type { GetReservationsInput } from '@ski-blazek/api/schemas'
import type { PickUpSearch } from './pickUpSearch'
import type { PrepSearch } from './prepSearch'
import type { ReturnSearch } from './returnSearch'

/** The search params of the counter pages. They differ only in `dateMode`. */
export type CounterSearch = PrepSearch | PickUpSearch | ReturnSearch

/**
 * The `reservation.list` input for a given search. Fields are listed by hand so
 * a non-query param can't leak into `loaderDeps`, and so the loader and the
 * component build the same query key.
 * @see https://tanstack.com/router/latest/docs/guide/data-loading#using-loaderdeps-to-access-search-params
 */
export const toListInput = ({
	page,
	itemsPerPage,
	search,
	from,
	to,
	dateMode,
	kind,
	orderBy,
	orderDirection,
}: CounterSearch): GetReservationsInput => ({
	page,
	itemsPerPage,
	search,
	from,
	to,
	dateMode,
	kind,
	orderBy,
	orderDirection,
})
