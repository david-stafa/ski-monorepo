import type { EquipmentItemType } from '@ski-blazek/db/browser'
import { useIsMobile } from '@ski-blazek/ui/hooks/use-mobile'
import type { ReactNode } from 'react'
import { PageHeader } from '~/components/ui/PageHeader'
import { SearchField } from '~/components/ui/SearchField'
import { type SortColumn, SortField } from '~/components/ui/SortField'
import { type EquipmentListSearch, NO_EQUIPMENT_FILTERS } from '../helpers/equipmentFilters'
import { leadsWithLength } from '../helpers/equipmentIdentity'
import { SORT_BY_LAST_CHECKED } from '../helpers/equipmentSort'
import { EquipmentDropdown } from './EquipmentDropdown'
import { EquipmentFilterButton } from './EquipmentFilterButton'

type EquipmentHeaderProps = {
	label: string
	type: EquipmentItemType
	addButton: ReactNode
	/** What the list can be sorted by on a phone. */
	sortColumns: SortColumn<string>[]
	filters: EquipmentListSearch
	/*  Method syntax on purpose: it lets each page pass its own `setFilters`,
	    whose `orderBy` is narrower than the `string` above.  */
	setFilters(filters: Partial<EquipmentListSearch>): void
}

export const EquipmentHeader = ({
	label,
	type,
	addButton,
	sortColumns,
	filters,
	setFilters,
}: EquipmentHeaderProps) => {
	const isMobile = useIsMobile()
	const isInventory = Boolean(filters.inventory)

	return (
		<>
			<PageHeader
				title={label}
				actions={
					<>
						<EquipmentDropdown
							isInventory={isInventory}
							onInventoryToggle={(next) =>
								setFilters({
									inventory: next || undefined,
									checkedFilter: 'all',
									page: 1,
								})
							}
							type={type}
						/>
						{addButton}
					</>
				}
			/>

			{/*  Search and filters  */}
			<div className="flex items-center gap-2">
				<SearchField
					searchValue={filters.search}
					// long for a phone, where the field keeps its short hint
					placeholder={
						leadsWithLength(type) && !isMobile ? 'Hledat délku, značku nebo model...' : undefined
					}
					onSearch={(search) => setFilters({ search, page: 1 })}
				/>
				<EquipmentFilterButton
					sortField={
						<SortField
							columns={
								isInventory || filters.orderBy === SORT_BY_LAST_CHECKED.value
									? [SORT_BY_LAST_CHECKED, ...sortColumns]
									: sortColumns
							}
							orderBy={filters.orderBy}
							orderDirection={filters.orderDirection}
							onSortChange={(orderBy, orderDirection) =>
								setFilters({ orderBy, orderDirection, page: 1 })
							}
						/>
					}
					filters={filters}
					onFiltersChange={(changed) => setFilters({ ...changed, page: 1 })}
					onClear={() => setFilters({ ...NO_EQUIPMENT_FILTERS, page: 1 })}
					isInventura={isInventory}
				/>
			</div>
		</>
	)
}
