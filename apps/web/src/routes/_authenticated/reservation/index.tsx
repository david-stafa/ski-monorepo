import type { GetReservationsInput } from '@ski-blazek/api/schemas'
import {
	Table,
	TableBody,
	TableHead,
	TableHeader,
	TableHeadSortable,
	TableRow,
} from '@ski-blazek/ui/components/table'
import { useSuspenseQuery } from '@tanstack/react-query'
import { createFileRoute } from '@tanstack/react-router'
import { ListPanel } from '~/components/ui/ListPanel'
import { PageHeader } from '~/components/ui/PageHeader'
import { ResetFiltersButton } from '~/components/ui/ResetFiltersButton'
import { SearchField } from '~/components/ui/SearchField'
import { ReservationFilters } from '~/domains/reservation/components/ReservationFilters'
import { ReservationRow } from '~/domains/reservation/components/ReservationRow'
import { listSearchSchema } from '~/domains/reservation/listSearch'
import { useFilters } from '~/hooks/useFilter'
import { trpc } from '~/lib/trpc'

export const Route = createFileRoute('/_authenticated/reservation/')({
	validateSearch: listSearchSchema,
	loaderDeps: ({
		search: {
			page,
			itemsPerPage,
			orderBy,
			orderDirection,
			search,
			statuses,
			kind,
			from,
			to,
			dateMode,
		},
	}) => ({
		page,
		itemsPerPage,
		orderBy,
		orderDirection,
		search,
		statuses,
		kind,
		from,
		to,
		dateMode,
	}),
	loader: async ({ context, deps }) => {
		return context.queryClient.ensureQueryData(context.trpc.reservation.list.queryOptions(deps))
	},
	component: RouteComponent,
})

function RouteComponent() {
	const {
		filters: {
			page,
			itemsPerPage,
			orderBy,
			orderDirection,
			search,
			statuses,
			kind,
			from,
			to,
			dateMode,
		},
		setFilters,
		resetFilters,
	} = useFilters(Route.id)

	const isFiltered = Boolean(search || statuses?.length || from || to) || kind !== 'all'
	const clearFilters = () =>
		setFilters({
			search: undefined,
			statuses: undefined,
			kind: 'all',
			from: undefined,
			to: undefined,
			page: 1,
		})

	const handleFilterClick = (nextOrderBy: GetReservationsInput['orderBy']) => {
		setFilters({
			orderBy: nextOrderBy,
			orderDirection: nextOrderBy === orderBy && orderDirection === 'asc' ? 'desc' : 'asc',
			page: 1,
		})
	}

	/*  Get reservations query  */
	const { data } = useSuspenseQuery(
		trpc.reservation.list.queryOptions({
			page,
			itemsPerPage,
			orderBy,
			orderDirection,
			search,
			statuses,
			kind,
			from,
			to,
			dateMode,
		})
	)

	return (
		<div className="flex flex-col gap-4">
			<PageHeader title="Rezervace" />

			{/*  Create reservation, filters and reset  */}
			<div className="flex items-center justify-between gap-2">
				<SearchField
					searchValue={search}
					placeholder="Hledat jméno nebo telefon..."
					onSearch={(search) => setFilters({ search, page: 1 })}
					className="h-10 max-w-none flex-1 md:max-w-xs"
				/>

				<div className="flex items-center gap-2">
					<ResetFiltersButton
						resetFilters={resetFilters}
						defaultSearch={listSearchSchema.parse({})}
						currentSearch={{
							page,
							itemsPerPage,
							orderBy,
							orderDirection,
							search,
							statuses,
							kind,
							from,
							to,
							dateMode,
						}}
					/>

					<ReservationFilters
						kind={kind}
						onKindChange={(kind) => setFilters({ kind, page: 1 })}
						statuses={statuses}
						// no statuses means no filter; undefined keeps it out of the URL
						onStatusesChange={(statuses) =>
							setFilters({ statuses: statuses.length > 0 ? statuses : undefined, page: 1 })
						}
						from={from}
						to={to}
						onFromChange={(from) => setFilters({ from, page: 1 })}
						onToChange={(to) => setFilters({ to, page: 1 })}
					/>
				</div>
			</div>

			{/*  Table  */}
			<ListPanel
				page={page}
				itemsPerPage={itemsPerPage}
				totalCount={data.totalCount}
				onItemsPerPageChange={(itemsPerPage) => setFilters({ itemsPerPage, page: 1 })}
				emptyText={
					isFiltered ? 'Žádné rezervace neodpovídají filtrům.' : 'Žádné rezervace nebyly nalezeny.'
				}
				onClearFilters={isFiltered ? clearFilters : undefined}
			>
				<Table>
					<TableHeader>
						<TableRow>
							<TableHead>Akce</TableHead>
							<TableHeadSortable
								sorted={orderBy === 'name' ? orderDirection : false}
								onClick={() => handleFilterClick('name')}
							>
								Jméno
							</TableHeadSortable>
							<TableHead>Stav</TableHead>
							<TableHeadSortable
								sorted={orderBy === 'startDate' ? orderDirection : false}
								onClick={() => handleFilterClick('startDate')}
							>
								Od
							</TableHeadSortable>
							<TableHeadSortable
								sorted={orderBy === 'endDate' ? orderDirection : false}
								onClick={() => handleFilterClick('endDate')}
							>
								Do
							</TableHeadSortable>
							<TableHead>Telefon</TableHead>
							<TableHead>Osoby</TableHead>
							<TableHead>Vybavení</TableHead>
							<TableHeadSortable
								sorted={orderBy === 'createdAt' ? orderDirection : false}
								onClick={() => handleFilterClick('createdAt')}
							>
								Vytvořeno
							</TableHeadSortable>
						</TableRow>
					</TableHeader>
					<TableBody>
						{data.reservations.map((item) => (
							<ReservationRow reservation={item} key={item.id} showCreatedAt />
						))}
					</TableBody>
				</Table>
			</ListPanel>
		</div>
	)
}
