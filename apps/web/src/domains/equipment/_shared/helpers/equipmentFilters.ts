import type {
	ArchivedFilter,
	CheckedFilter,
	GenderFilter,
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
}

const isPropertyFiltered = (filter: PropertyFilter = 'all') => filter !== 'all'

export const hasEquipmentFilters = (filters: EquipmentFilters) =>
	Boolean(filters.search) ||
	filters.checkedFilter !== NO_EQUIPMENT_FILTERS.checkedFilter ||
	filters.archivedFilter !== NO_EQUIPMENT_FILTERS.archivedFilter ||
	filters.genderFilter !== NO_EQUIPMENT_FILTERS.genderFilter ||
	isPropertyFiltered(filters.kidsFilter) ||
	isPropertyFiltered(filters.oldFilter) ||
	isPropertyFiltered(filters.vipFilter)
