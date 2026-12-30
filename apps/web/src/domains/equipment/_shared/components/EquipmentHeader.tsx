import type { PaginationInput } from '@ski-blazek/api/schemas'
import type { EquipmentItemType } from '@ski-blazek/db/browser'
import type { ReactNode } from 'react'
import { PageHeader } from '~/components/ui/PageHeader'
import { SearchField } from '~/components/ui/SearchField'
import { type EquipmentFilters, NO_EQUIPMENT_FILTERS } from '../helpers/equipmentFilters'
import { EquipmentDropdown } from './EquipmentDropdown'
import { EquipmentFilterButton } from './EquipmentFilterButton'

/*  The search params every equipment list page shares. `orderBy` is a
    different enum per type — the header only passes it through, so `string`.  */
type EquipmentListSearch = PaginationInput &
	EquipmentFilters & {
		orderBy: string
		orderDirection: 'asc' | 'desc'
	}

type EquipmentHeaderProps = {
	label: string
	type: EquipmentItemType
	addButton: ReactNode
	filters: EquipmentListSearch & { inventory?: boolean }
	/*  Method syntax on purpose: it lets each page pass its own `setFilters`,
	    whose `orderBy` is narrower than the `string` above.  */
	setFilters(filters: Partial<EquipmentListSearch & { inventory?: boolean }>): void
}

export const EquipmentHeader = ({
	label,
	type,
	addButton,
	filters,
	setFilters,
}: EquipmentHeaderProps) => {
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
					onSearch={(search) => setFilters({ search, page: 1 })}
				/>
				<EquipmentFilterButton
					filters={filters}
					onFiltersChange={(changed) => setFilters({ ...changed, page: 1 })}
					onClear={() => setFilters({ ...NO_EQUIPMENT_FILTERS, page: 1 })}
					isInventura={isInventory}
				/>
			</div>
		</>
	)
}
