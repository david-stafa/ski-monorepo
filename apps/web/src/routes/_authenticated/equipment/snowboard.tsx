import { type GetSnowboardInput, getSnowboardInputSchema } from '@ski-blazek/api/schemas'
import { EquipmentItemType } from '@ski-blazek/db/browser'
import { Table, TableBody } from '@ski-blazek/ui/components/table'
import { useIsMobile } from '@ski-blazek/ui/hooks/use-mobile'
import { useSuspenseQuery } from '@tanstack/react-query'
import { createFileRoute } from '@tanstack/react-router'
import { CompactList } from '~/components/ui/CompactRow'
import type { SortColumn } from '~/components/ui/SortField'
import { AddEquipmentButton } from '~/domains/equipment/_shared/components/AddEquipmentButton'
import { EquipmentCompactRow } from '~/domains/equipment/_shared/components/EquipmentCompactRow'
import { EquipmentHeader } from '~/domains/equipment/_shared/components/EquipmentHeader'
import { EquipmentListPanel } from '~/domains/equipment/_shared/components/EquipmentListPanel'
import { EquipmentTableHeader } from '~/domains/equipment/_shared/components/EquipmentTableHeader'
import { EquipmentTableRow } from '~/domains/equipment/_shared/components/EquipmentTableRow'
import { equipmentSearchSchema } from '~/domains/equipment/_shared/helpers/equipmentSearchSchema'
import {
	SORT_BY_BRAND,
	SORT_BY_LENGTH,
	SORT_BY_MODEL,
} from '~/domains/equipment/_shared/helpers/equipmentSort'
import { useFilters } from '~/hooks/useFilter'
import { trpc } from '~/lib/trpc'

export const Route = createFileRoute('/_authenticated/equipment/snowboard')({
	validateSearch: equipmentSearchSchema(getSnowboardInputSchema),
	loaderDeps: ({ search: { inventory: _inventory, ...listInput } }) => listInput,
	loader: async ({ context, deps }) => {
		return context.queryClient.ensureQueryData(
			context.trpc.equipment.snowboard.list.queryOptions(deps)
		)
	},
	component: RouteComponent,
})

const SORT_COLUMNS: SortColumn<GetSnowboardInput['orderBy']>[] = [
	SORT_BY_LENGTH,
	SORT_BY_BRAND,
	SORT_BY_MODEL,
]

function RouteComponent() {
	const isMobile = useIsMobile()
	const { filters, setFilters } = useFilters(Route.id)
	const { inventory, ...listInput } = filters
	const isInventory = Boolean(inventory)

	const { data } = useSuspenseQuery(trpc.equipment.snowboard.list.queryOptions(listInput))

	return (
		<div className="flex flex-col gap-4">
			<EquipmentHeader
				label="Snowboardy"
				type={EquipmentItemType.SNOWBOARD}
				addButton={<AddEquipmentButton type={EquipmentItemType.SNOWBOARD} />}
				sortColumns={SORT_COLUMNS}
				filters={filters}
				setFilters={setFilters}
			/>

			<EquipmentListPanel
				type={EquipmentItemType.SNOWBOARD}
				filters={filters}
				setFilters={setFilters}
				totalCount={data.totalCount}
			>
				{isMobile ? (
					<CompactList>
						{data.snowboards.map((row) => (
							<EquipmentCompactRow
								key={row.id}
								equipment={{ type: EquipmentItemType.SNOWBOARD, row }}
								isInventory={isInventory}
							/>
						))}
					</CompactList>
				) : (
					<Table>
						<EquipmentTableHeader
							type={EquipmentItemType.SNOWBOARD}
							filters={filters}
							setFilters={setFilters}
						/>
						<TableBody>
							{data.snowboards.map((row) => (
								<EquipmentTableRow
									key={row.id}
									equipment={{ type: EquipmentItemType.SNOWBOARD, row }}
									isInventory={isInventory}
								/>
							))}
						</TableBody>
					</Table>
				)}
			</EquipmentListPanel>
		</div>
	)
}
