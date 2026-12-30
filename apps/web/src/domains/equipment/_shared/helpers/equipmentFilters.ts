import type { ArchivedFilter, CheckedFilter } from '@ski-blazek/api/schemas'

type EquipmentFilters = {
	search?: string
	checkedFilter: CheckedFilter
	archivedFilter: ArchivedFilter
}

/** What an equipment list shows before anyone filters it. Sorting, page size
 * and inventory mode are not filters, so clearing leaves them alone. */
export const NO_EQUIPMENT_FILTERS: EquipmentFilters = {
	search: undefined,
	checkedFilter: 'all',
	archivedFilter: 'active',
}

export const hasEquipmentFilters = ({ search, checkedFilter, archivedFilter }: EquipmentFilters) =>
	Boolean(search) ||
	checkedFilter !== NO_EQUIPMENT_FILTERS.checkedFilter ||
	archivedFilter !== NO_EQUIPMENT_FILTERS.archivedFilter
