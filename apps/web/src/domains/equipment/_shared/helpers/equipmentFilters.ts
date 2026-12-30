import type {
	ArchivedFilter,
	CheckedFilter,
	GenderFilter,
	PaginationInput,
	PropertyFilter,
} from '@ski-blazek/api/schemas'

export type EquipmentFilters = {
	search?: string
	checkedFilter: CheckedFilter
	archivedFilter: ArchivedFilter
	genderFilter: GenderFilter
	/** Missing on the types that don't have the property. */
	kidsFilter?: PropertyFilter
	oldFilter?: PropertyFilter
	vipFilter?: PropertyFilter
	boaFilter?: PropertyFilter
	gogglesFilter?: PropertyFilter
}

/** The search params every equipment list page shares. `orderBy` is a different
 * enum per type; the shared components only pass it through, so `string`. */
export type EquipmentListSearch = PaginationInput &
	EquipmentFilters & {
		orderBy: string
		orderDirection: 'asc' | 'desc'
		inventory?: boolean
	}

/** What an equipment list shows before anyone filters it. Sorting, page size
 * and inventory mode are not filters, so clearing leaves them alone. */
export const NO_EQUIPMENT_FILTERS: EquipmentFilters = {
	search: undefined,
	checkedFilter: 'all',
	archivedFilter: 'active',
	genderFilter: 'all',
	// undefined takes them out of the URL, which means "all" for a type that
	// has the property and nothing for one that doesn't
	kidsFilter: undefined,
	oldFilter: undefined,
	vipFilter: undefined,
	boaFilter: undefined,
	gogglesFilter: undefined,
}

/** How many filters in the "Filtry" popup are on. The search has its own field. */
export const countEquipmentFilters = (filters: EquipmentFilters) =>
	[
		filters.checkedFilter !== NO_EQUIPMENT_FILTERS.checkedFilter,
		filters.archivedFilter !== NO_EQUIPMENT_FILTERS.archivedFilter,
		filters.genderFilter !== NO_EQUIPMENT_FILTERS.genderFilter,
		(filters.kidsFilter ?? 'all') !== 'all',
		(filters.oldFilter ?? 'all') !== 'all',
		(filters.vipFilter ?? 'all') !== 'all',
		(filters.boaFilter ?? 'all') !== 'all',
		(filters.gogglesFilter ?? 'all') !== 'all',
	].filter(Boolean).length

export const hasEquipmentFilters = (filters: EquipmentFilters) =>
	Boolean(filters.search) || countEquipmentFilters(filters) > 0
