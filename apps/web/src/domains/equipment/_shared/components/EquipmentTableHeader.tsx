import type { EquipmentItemType } from '@ski-blazek/db/browser'
import { TableHead, TableHeader, TableRow } from '@ski-blazek/ui/components/table'
import type { ReactNode } from 'react'
import { RowMenuHead } from '~/components/ui/RowMenu'
import { SortHead } from '~/components/ui/SortHead'
import type { EquipmentListSearch } from '../helpers/equipmentFilters'
import { leadsWithLength } from '../helpers/equipmentIdentity'

type EquipmentTableHeaderProps = {
	type: EquipmentItemType
	filters: EquipmentListSearch
	/*  Method syntax on purpose, as in `EquipmentHeader`.  */
	setFilters(filters: Partial<EquipmentListSearch>): void
	/** The columns only this type has, between "Model" and "Vlastnosti". */
	children?: ReactNode
}

/** The columns of an equipment table. `EquipmentTableRow` fills them. */
export const EquipmentTableHeader = ({
	type,
	filters,
	setFilters,
	children,
}: EquipmentTableHeaderProps) => {
	const sort = { filters, setFilters }

	return (
		<TableHeader>
			<TableRow>
				{filters.inventory && (
					<SortHead column="lastCheckedAt" {...sort} className="w-28">
						Inventura
					</SortHead>
				)}
				{leadsWithLength(type) ? (
					<SortHead column="length" {...sort}>
						Délka
					</SortHead>
				) : (
					<SortHead column="articleNumber" {...sort}>
						Číslo
					</SortHead>
				)}
				<SortHead column="brand" {...sort}>
					Značka
				</SortHead>
				<SortHead column="model" {...sort}>
					Model
				</SortHead>
				{children}
				<TableHead>Vlastnosti</TableHead>
				<RowMenuHead />
			</TableRow>
		</TableHeader>
	)
}
