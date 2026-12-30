import { type GetSkiInput, getSkiInputSchema, isChecked } from '@ski-blazek/api/schemas'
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
import { cn } from '@ski-blazek/ui/lib/utils'
import { useSuspenseQuery } from '@tanstack/react-query'
import { createFileRoute, useNavigate } from '@tanstack/react-router'
import { z } from 'zod'
import { CustomItemPerPageSelect, CustomPagination } from '~/components/ui/CustomPagination'
import { GenderBadge } from '~/domains/equipment/_shared/components/badges/GenderBadge'
import { KidsBadge } from '~/domains/equipment/_shared/components/badges/KidsBadge'
import { OldBadge } from '~/domains/equipment/_shared/components/badges/OldBadge'
import { VipBadge } from '~/domains/equipment/_shared/components/badges/VipBadge'
import { EquipmentHeader } from '~/domains/equipment/_shared/components/EquipmentHeader'
import { EquipmentLink } from '~/domains/equipment/_shared/components/EquipmentLink'
import { StockCheckCheckbox } from '~/domains/equipment/_shared/components/StockCheckCheckbox'
import { formatArticleNumber } from '~/domains/equipment/_shared/helpers/formatArticleNumber'
import { AddSkiButton } from '~/domains/equipment/ski/components/AddSkiButton'
import { SkiActions } from '~/domains/equipment/ski/components/SkiActions'
import { useFilters } from '~/hooks/useFilter'
import { trpc } from '~/lib/trpc'

export const Route = createFileRoute('/_authenticated/equipment/ski')({
	// `inventory` is client-only — it toggles the stock-check UI and is
	// deliberately left out of `loaderDeps`, so it never reaches the API.
	validateSearch: getSkiInputSchema.extend({ inventory: z.boolean().optional() }),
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
		return context.queryClient.ensureQueryData(context.trpc.equipment.ski.list.queryOptions(deps))
	},
	component: RouteComponent,
})

function RouteComponent() {
	const { filters, setFilters, resetFilters } = useFilters(Route.id)
	const { page, itemsPerPage, orderBy, orderDirection, search, checkedFilter, archivedFilter } =
		filters
	const navigate = useNavigate()

	const isInventory = Boolean(filters.inventory)
	const defaultSearch = getSkiInputSchema.parse({})

	const handleFilterClick = (nextOrderBy: GetSkiInput['orderBy']) => {
		setFilters({
			orderBy: nextOrderBy,
			orderDirection: nextOrderBy === orderBy && orderDirection === 'asc' ? 'desc' : 'asc',
			page: 1,
		})
	}

	/*  Get Ski Query   */
	const { data } = useSuspenseQuery(
		trpc.equipment.ski.list.queryOptions({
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
				label="Lyže"
				type={EquipmentItemType.SKI}
				totalCount={data.totalCount}
				addButton={<AddSkiButton />}
				filters={filters}
				defaultSearch={defaultSearch}
				setFilters={setFilters}
				resetFilters={resetFilters}
			/>

			{/*  Table  */}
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
							sorted={orderBy === 'gender' ? orderDirection : false}
							onClick={() => handleFilterClick('gender')}
						>
							Pohlaví
						</TableHeadSortable>
						<TableHeadSortable
							sorted={orderBy === 'isOld' ? orderDirection : false}
							onClick={() => handleFilterClick('isOld')}
						>
							Starší
						</TableHeadSortable>
						<TableHeadSortable
							sorted={orderBy === 'isVIP' ? orderDirection : false}
							onClick={() => handleFilterClick('isVIP')}
						>
							VIP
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
					{data.skis.length === 0 ? (
						<TableRow>
							<TableCell colSpan={isInventory ? 10 : 9} className="h-50 text-center">
								Žádné lyže nebyly nalezeny.
							</TableCell>
						</TableRow>
					) : (
						data.skis.map((item) => (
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
											type={EquipmentItemType.SKI}
										/>
									</TableCell>
								)}
								<TableCell
									className="flex items-center gap-2"
									// its menu and dialogs, not a click on the row
									onClick={(event) => event.stopPropagation()}
								>
									<SkiActions defaultValues={item} />
								</TableCell>
								<TableCell>
									<EquipmentLink equipmentItemId={item.equipmentItemId}>
										{formatArticleNumber(item.equipmentItem)}
									</EquipmentLink>
								</TableCell>
								<TableCell>{item.brand}</TableCell>
								<TableCell>{item.model ? item.model : '—'}</TableCell>
								<TableCell>{item.length}</TableCell>
								<TableCell>
									<GenderBadge gender={item.gender} isKid={item.isKids} />
								</TableCell>
								<TableCell>{item.isOld ? <OldBadge /> : '—'}</TableCell>
								<TableCell>{item.isVIP ? <VipBadge /> : '—'}</TableCell>
								<TableCell>{item.isKids ? <KidsBadge /> : '—'}</TableCell>
							</TableRow>
						))
					)}
				</TableBody>
			</Table>

			<div className="flex items-center justify-between">
				{/*  Pagination   */}
				<CustomPagination
					currentPage={page}
					itemsCount={data.totalCount}
					itemsPerPage={itemsPerPage}
				/>
				{/*  Item per page select  */}
				<CustomItemPerPageSelect
					itemsPerPage={itemsPerPage}
					onValueChange={(value) => {
						setFilters({
							itemsPerPage: Number(value),
							page: 1,
						})
					}}
				/>
			</div>
		</div>
	)
}
