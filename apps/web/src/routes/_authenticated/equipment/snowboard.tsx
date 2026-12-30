import { type GetSnowboardInput, getSnowboardInputSchema, isChecked } from '@ski-blazek/api/schemas'
import { EquipmentItemType } from '@ski-blazek/db/browser'
import {
	Table,
	TableBody,
	TableCell,
	TableHead,
	TableHeader,
	TableHeadSortable,
	TableRow,
} from '@ski-blazek/ui/components/table'
import { useIsMobile } from '@ski-blazek/ui/hooks/use-mobile'
import { cn } from '@ski-blazek/ui/lib/utils'
import { useSuspenseQuery } from '@tanstack/react-query'
import { createFileRoute, useNavigate } from '@tanstack/react-router'
import { CompactList } from '~/components/ui/CompactRow'
import { ListPanel } from '~/components/ui/ListPanel'
import type { SortColumn } from '~/components/ui/SortField'
import { AddEquipmentButton } from '~/domains/equipment/_shared/components/AddEquipmentButton'
import { EquipmentPropertyTags } from '~/domains/equipment/_shared/components/badges/EquipmentPropertyTags'
import { IdentityTag } from '~/domains/equipment/_shared/components/badges/IdentityTag'
import { EquipmentActions } from '~/domains/equipment/_shared/components/EquipmentActions'
import { EquipmentCompactRow } from '~/domains/equipment/_shared/components/EquipmentCompactRow'
import { EquipmentHeader } from '~/domains/equipment/_shared/components/EquipmentHeader'
import { EquipmentLink } from '~/domains/equipment/_shared/components/EquipmentLink'
import { StockCheckCheckbox } from '~/domains/equipment/_shared/components/StockCheckCheckbox'
import {
	hasEquipmentFilters,
	NO_EQUIPMENT_FILTERS,
} from '~/domains/equipment/_shared/helpers/equipmentFilters'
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
	const { page, itemsPerPage, orderBy, orderDirection } = listInput
	const navigate = useNavigate()

	const isInventory = Boolean(inventory)
	const isFiltered = hasEquipmentFilters(filters)

	const handleFilterClick = (nextOrderBy: GetSnowboardInput['orderBy']) => {
		setFilters({
			orderBy: nextOrderBy,
			orderDirection: nextOrderBy === orderBy && orderDirection === 'asc' ? 'desc' : 'asc',
			page: 1,
		})
	}

	/*  Get Snowboard Query   */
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

			{/*  Table  */}
			<ListPanel
				page={page}
				itemsPerPage={itemsPerPage}
				totalCount={data.totalCount}
				onItemsPerPageChange={(itemsPerPage) => setFilters({ itemsPerPage, page: 1 })}
				emptyText={
					isFiltered
						? 'Žádné snowboardy neodpovídají filtrům.'
						: 'Žádné snowboardy nebyly nalezeny.'
				}
				onClearFilters={
					isFiltered ? () => setFilters({ ...NO_EQUIPMENT_FILTERS, page: 1 }) : undefined
				}
			>
				{isMobile ? (
					<CompactList>
						{data.snowboards.map((item) => (
							<EquipmentCompactRow
								key={item.id}
								equipmentItemId={item.equipmentItemId}
								type={EquipmentItemType.SNOWBOARD}
								identity={`${item.length} cm`}
								brand={item.brand}
								model={item.model}
								tags={<EquipmentPropertyTags gender={item.gender} fallback={null} />}
								actions={
									<EquipmentActions equipment={{ type: EquipmentItemType.SNOWBOARD, row: item }} />
								}
								isInventory={isInventory}
								lastCheckedAt={item.equipmentItem.lastCheckedAt}
							/>
						))}
					</CompactList>
				) : (
					<Table>
						<TableHeader>
							<TableRow>
								{isInventory && (
									<TableHeadSortable
										sorted={orderBy === 'lastCheckedAt' ? orderDirection : false}
										onClick={() => handleFilterClick('lastCheckedAt')}
										className="w-28"
									>
										Inventura
									</TableHeadSortable>
								)}
								<TableHead>Akce</TableHead>
								<TableHeadSortable
									sorted={orderBy === 'length' ? orderDirection : false}
									onClick={() => handleFilterClick('length')}
								>
									Délka
								</TableHeadSortable>
								<TableHeadSortable
									sorted={orderBy === 'brand' ? orderDirection : false}
									onClick={() => handleFilterClick('brand')}
								>
									Značka
								</TableHeadSortable>
								<TableHeadSortable
									sorted={orderBy === 'model' ? orderDirection : false}
									onClick={() => handleFilterClick('model')}
								>
									Model
								</TableHeadSortable>
								<TableHead>Vlastnosti</TableHead>
							</TableRow>
						</TableHeader>
						<TableBody>
							{data.snowboards.map((item) => (
								<TableRow
									key={item.id}
									onClick={() =>
										navigate({
											to: '/equipment/$equipmentId',
											params: { equipmentId: item.equipmentItemId },
										})
									}
									className={cn(
										'cursor-pointer',
										isInventory &&
											isChecked(item.equipmentItem.lastCheckedAt) &&
											'bg-success/10 hover:bg-success/15'
									)}
								>
									{isInventory && (
										// its own control, not a click on the row
										<TableCell onClick={(event) => event.stopPropagation()}>
											<StockCheckCheckbox
												equipmentItemId={item.equipmentItemId}
												lastCheckedAt={item.equipmentItem.lastCheckedAt}
												type={EquipmentItemType.SNOWBOARD}
											/>
										</TableCell>
									)}
									<TableCell
										className="flex items-center gap-2"
										// its menu and dialogs, not a click on the row
										onClick={(event) => event.stopPropagation()}
									>
										<EquipmentActions
											equipment={{ type: EquipmentItemType.SNOWBOARD, row: item }}
										/>
									</TableCell>
									<TableCell>
										<EquipmentLink equipmentItemId={item.equipmentItemId}>
											<IdentityTag>{item.length} cm</IdentityTag>
										</EquipmentLink>
									</TableCell>
									<TableCell>{item.brand}</TableCell>
									<TableCell>{item.model ? item.model : '—'}</TableCell>
									<TableCell>
										<EquipmentPropertyTags gender={item.gender} />
									</TableCell>
								</TableRow>
							))}
						</TableBody>
					</Table>
				)}
			</ListPanel>
		</div>
	)
}
