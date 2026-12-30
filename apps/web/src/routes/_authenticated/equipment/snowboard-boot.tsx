import {
	type GetSnowboardBootInput,
	getSnowboardBootInputSchema,
	isChecked,
} from '@ski-blazek/api/schemas'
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
import { z } from 'zod'
import { ListPanel } from '~/components/ui/ListPanel'
import { GenderBadge } from '~/domains/equipment/_shared/components/badges/GenderBadge'
import { KidsBadge } from '~/domains/equipment/_shared/components/badges/KidsBadge'
import { EquipmentHeader } from '~/domains/equipment/_shared/components/EquipmentHeader'
import { EquipmentLink } from '~/domains/equipment/_shared/components/EquipmentLink'
import { StockCheckCheckbox } from '~/domains/equipment/_shared/components/StockCheckCheckbox'
import {
	hasEquipmentFilters,
	NO_EQUIPMENT_FILTERS,
} from '~/domains/equipment/_shared/helpers/equipmentFilters'
import { formatArticleNumber } from '~/domains/equipment/_shared/helpers/formatArticleNumber'
import { AddSnowboardBootButton } from '~/domains/equipment/snowboardBoot/components/AddSnowboardBootButton'
import { SnowboardBootActions } from '~/domains/equipment/snowboardBoot/components/SnowboardBootActions'
import { useFilters } from '~/hooks/useFilter'
import { trpc } from '~/lib/trpc'

export const Route = createFileRoute('/_authenticated/equipment/snowboard-boot')({
	// `inventory` is client-only — it toggles the stock-check UI and is
	// deliberately left out of `loaderDeps`, so it never reaches the API.
	validateSearch: getSnowboardBootInputSchema.extend({ inventory: z.boolean().optional() }),
	loaderDeps: ({
		search: { page, itemsPerPage, orderBy, orderDirection, search, checkedFilter, archivedFilter },
	}) => ({
		page,
		itemsPerPage,
		orderBy,
		orderDirection,
		search,
		checkedFilter,
		archivedFilter,
	}),
	loader: async ({ context, deps }) => {
		return context.queryClient.ensureQueryData(
			context.trpc.equipment.snowboardBoot.list.queryOptions(deps)
		)
	},
	component: RouteComponent,
})

function RouteComponent() {
	const { filters, setFilters, resetFilters } = useFilters(Route.id)
	const { page, itemsPerPage, orderBy, orderDirection, search, checkedFilter, archivedFilter } =
		filters
	const navigate = useNavigate()
	const isMobile = useIsMobile()

	const isInventory = Boolean(filters.inventory)
	const isFiltered = hasEquipmentFilters(filters)
	const defaultSearch = getSnowboardBootInputSchema.parse({})

	const handleFilterClick = (nextOrderBy: GetSnowboardBootInput['orderBy']) => {
		setFilters({
			orderBy: nextOrderBy,
			orderDirection: nextOrderBy === orderBy && orderDirection === 'asc' ? 'desc' : 'asc',
			page: 1,
		})
	}

	/*  Get Snowboard Boot Query   */
	const { data } = useSuspenseQuery(
		trpc.equipment.snowboardBoot.list.queryOptions({
			page,
			itemsPerPage,
			orderBy,
			orderDirection,
			search,
			checkedFilter,
			archivedFilter,
		})
	)

	return (
		<div className="flex flex-col gap-4">
			<EquipmentHeader
				label={isMobile ? 'Snowb. boty' : 'Snowboardové boty'}
				type={EquipmentItemType.SNOWBOARD_BOOT}
				addButton={<AddSnowboardBootButton />}
				filters={filters}
				defaultSearch={defaultSearch}
				setFilters={setFilters}
				resetFilters={resetFilters}
			/>

			{/*  Table  */}
			<ListPanel
				page={page}
				itemsPerPage={itemsPerPage}
				totalCount={data.totalCount}
				onItemsPerPageChange={(itemsPerPage) => setFilters({ itemsPerPage, page: 1 })}
				emptyText={
					isFiltered
						? 'Žádné snowboardové boty neodpovídají filtrům.'
						: 'Žádné snowboardové boty nebyly nalezeny.'
				}
				onClearFilters={
					isFiltered ? () => setFilters({ ...NO_EQUIPMENT_FILTERS, page: 1 }) : undefined
				}
			>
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
								sorted={orderBy === 'isBoa' ? orderDirection : false}
								onClick={() => handleFilterClick('isBoa')}
							>
								BOA systém
							</TableHeadSortable>
							<TableHeadSortable
								sorted={orderBy === 'gender' ? orderDirection : false}
								onClick={() => handleFilterClick('gender')}
							>
								Pohlaví
							</TableHeadSortable>
							<TableHeadSortable
								sorted={orderBy === 'isKids' ? orderDirection : false}
								onClick={() => handleFilterClick('isKids')}
							>
								Dětské
							</TableHeadSortable>
						</TableRow>
					</TableHeader>
					<TableBody>
						{data.snowboardBoots.map((item) => (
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
											type={EquipmentItemType.SNOWBOARD_BOOT}
										/>
									</TableCell>
								)}
								<TableCell
									className="flex items-center gap-2"
									// its menu and dialogs, not a click on the row
									onClick={(event) => event.stopPropagation()}
								>
									<SnowboardBootActions defaultValues={item} />
								</TableCell>
								<TableCell>
									<EquipmentLink equipmentItemId={item.equipmentItemId}>
										{formatArticleNumber(item.equipmentItem)}
									</EquipmentLink>
								</TableCell>
								<TableCell>{item.brand}</TableCell>
								<TableCell>{item.model ? item.model : '—'}</TableCell>
								<TableCell>{item.length}</TableCell>
								<TableCell>{item.isBoa ? 'Ano' : '—'}</TableCell>
								<TableCell>
									<GenderBadge gender={item.gender} isKid={item.isKids} />
								</TableCell>
								<TableCell>{item.isKids ? <KidsBadge /> : '—'}</TableCell>
							</TableRow>
						))}
					</TableBody>
				</Table>
			</ListPanel>
		</div>
	)
}
