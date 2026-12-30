import type { EquipmentItemType } from '@ski-blazek/db/browser'
import type { ReactNode } from 'react'
import { ListPanel } from '~/components/ui/ListPanel'
import {
	type EquipmentListSearch,
	hasEquipmentFilters,
	NO_EQUIPMENT_FILTERS,
} from '../helpers/equipmentFilters'
import { EQUIPMENT_LISTS } from '../helpers/equipmentLists'

type EquipmentListPanelProps = {
	type: EquipmentItemType
	filters: EquipmentListSearch
	/*  Method syntax on purpose, as in `EquipmentHeader`.  */
	setFilters(filters: Partial<EquipmentListSearch>): void
	totalCount: number
	children: ReactNode
}

/** The frame of an equipment list: its empty state, pages and total. */
export const EquipmentListPanel = ({
	type,
	filters,
	setFilters,
	totalCount,
	children,
}: EquipmentListPanelProps) => {
	const isFiltered = hasEquipmentFilters(filters)
	const name = EQUIPMENT_LISTS[type].label.toLowerCase()

	return (
		<ListPanel
			page={filters.page}
			itemsPerPage={filters.itemsPerPage}
			totalCount={totalCount}
			onItemsPerPageChange={(itemsPerPage) => setFilters({ itemsPerPage, page: 1 })}
			emptyText={
				isFiltered ? `Žádné ${name} neodpovídají filtrům.` : `Žádné ${name} nebyly nalezeny.`
			}
			onClearFilters={
				isFiltered ? () => setFilters({ ...NO_EQUIPMENT_FILTERS, page: 1 }) : undefined
			}
		>
			{children}
		</ListPanel>
	)
}
