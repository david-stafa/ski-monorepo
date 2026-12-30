import { type GetSkiBootInput, getSkiBootInputSchema, isChecked } from '@ski-blazek/api/schemas'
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
import { colorLabel } from '~/domains/equipment/_shared/helpers/colorOptions'
import {
	hasEquipmentFilters,
	NO_EQUIPMENT_FILTERS,
} from '~/domains/equipment/_shared/helpers/equipmentFilters'
import { equipmentSearchSchema } from '~/domains/equipment/_shared/helpers/equipmentSearchSchema'
import {
	SORT_BY_ARTICLE_NUMBER,
	SORT_BY_BRAND,
	SORT_BY_COLOR,
	SORT_BY_LENGTH,
	SORT_BY_MODEL,
} from '~/domains/equipment/_shared/helpers/equipmentSort'
import { formatArticleNumber } from '~/domains/equipment/_shared/helpers/formatArticleNumber'
import { useFilters } from '~/hooks/useFilter'
import { trpc } from '~/lib/trpc'

export const Route = createFileRoute('/_authenticated/equipment/ski-boot')({
	validateSearch: equipmentSearchSchema(getSkiBootInputSchema),
	loaderDeps: ({ search: { inventory: _inventory, ...listInput } }) => listInput,
	loader: async ({ context, deps }) => {
		return context.queryClient.ensureQueryData(
			context.trpc.equipment.skiBoot.list.queryOptions(deps)
		)
	},
	component: RouteComponent,
})

const SORT_COLUMNS: SortColumn<GetSkiBootInput['orderBy']>[] = [
	SORT_BY_ARTICLE_NUMBER,
	SORT_BY_BRAND,
	SORT_BY_MODEL,
	SORT_BY_LENGTH,
	SORT_BY_COLOR,
]

function RouteComponent() {
	const { filters, setFilters } = useFilters(Route.id)
	const { inventory, ...listInput } = filters
	const { page, itemsPerPage, orderBy, orderDirection } = listInput
	const navigate = useNavigate()
	const isMobile = useIsMobile()

	const isInventory = Boolean(inventory)
	const isFiltered = hasEquipmentFilters(filters)

	const handleFilterClick = (nextOrderBy: GetSkiBootInput['orderBy']) => {
		setFilters({
			orderBy: nextOrderBy,
			orderDirection: nextOrderBy === orderBy && orderDirection === 'asc' ? 'desc' : 'asc',
			page: 1,
		})
	}

	/*  Get Ski Query   */
	const { data } = useSuspenseQuery(trpc.equipment.skiBoot.list.queryOptions(listInput))

	return (
		<div className="flex flex-col gap-4">
			<EquipmentHeader
				label={isMobile ? 'Lyžáky' : 'Lyžařské boty'}
				type={EquipmentItemType.SKI_BOOT}
				addButton={<AddEquipmentButton type={EquipmentItemType.SKI_BOOT} />}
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
						? 'Žádné lyžařské boty neodpovídají filtrům.'
						: 'Žádné lyžařské boty nebyly nalezeny.'
				}
				onClearFilters={
					isFiltered ? () => setFilters({ ...NO_EQUIPMENT_FILTERS, page: 1 }) : undefined
				}
			>
				{isMobile ? (
					<CompactList>
						{data.skiBoots.map((item) => (
							<EquipmentCompactRow
								key={item.id}
								equipmentItemId={item.equipmentItemId}
								type={EquipmentItemType.SKI_BOOT}
								identity={formatArticleNumber(item.equipmentItem)}
								brand={item.brand}
								model={item.model}
								facts={[`${item.length} mp`, item.color && colorLabel(item.color)]
									.filter(Boolean)
									.join(' · ')}
								tags={
									<EquipmentPropertyTags
										gender={item.gender}
										isKids={item.isKids}
										fallback={null}
									/>
								}
								actions={
									<EquipmentActions equipment={{ type: EquipmentItemType.SKI_BOOT, row: item }} />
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
									sorted={orderBy === 'articleNumber' ? orderDirection : false}
									onClick={() => handleFilterClick('articleNumber')}
								>
									Číslo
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
								<TableHeadSortable
									sorted={orderBy === 'length' ? orderDirection : false}
									onClick={() => handleFilterClick('length')}
								>
									Délka
								</TableHeadSortable>
								<TableHeadSortable
									sorted={orderBy === 'color' ? orderDirection : false}
									onClick={() => handleFilterClick('color')}
								>
									Barva
								</TableHeadSortable>
								<TableHead>Vlastnosti</TableHead>
							</TableRow>
						</TableHeader>
						<TableBody>
							{data.skiBoots.map((item) => (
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
												type={EquipmentItemType.SKI_BOOT}
											/>
										</TableCell>
									)}
									<TableCell
										className="flex items-center gap-2"
										// its menu and dialogs, not a click on the row
										onClick={(event) => event.stopPropagation()}
									>
										<EquipmentActions equipment={{ type: EquipmentItemType.SKI_BOOT, row: item }} />
									</TableCell>
									<TableCell>
										<EquipmentLink equipmentItemId={item.equipmentItemId}>
											<IdentityTag>{formatArticleNumber(item.equipmentItem)}</IdentityTag>
										</EquipmentLink>
									</TableCell>
									<TableCell>{item.brand}</TableCell>
									<TableCell>{item.model ? item.model : '—'}</TableCell>
									<TableCell>{item.length}</TableCell>
									<TableCell>{colorLabel(item.color)}</TableCell>
									<TableCell>
										<EquipmentPropertyTags gender={item.gender} isKids={item.isKids} />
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
