import { Table, TableBody, TableHead, TableHeader, TableRow } from '@ski-blazek/ui/components/table'
import { useIsMobile } from '@ski-blazek/ui/hooks/use-mobile'
import { useSuspenseQuery } from '@tanstack/react-query'
import { createFileRoute } from '@tanstack/react-router'
import { PlusIcon } from 'lucide-react'
import { ButtonLink } from '~/components/ui/button-link'
import { CompactList } from '~/components/ui/CompactRow'
import { ListPanel } from '~/components/ui/ListPanel'
import { PageHeader } from '~/components/ui/PageHeader'
import { RowMenuHead } from '~/components/ui/RowMenu'
import { SearchField } from '~/components/ui/SearchField'
import { SortField } from '~/components/ui/SortField'
import { SortHead } from '~/components/ui/SortHead'
import { ReservationCompactRow } from '~/domains/reservation/components/ReservationCompactRow'
import { ReservationFilters } from '~/domains/reservation/components/ReservationFilters'
import { ReservationRow } from '~/domains/reservation/components/ReservationRow'
import { LIST_SORT_COLUMNS } from '~/domains/reservation/helpers/reservationSort'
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
	const isMobile = useIsMobile()
	const { filters, setFilters } = useFilters(Route.id)
	const {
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
	} = filters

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
			<PageHeader
				title="Rezervace"
				// on a wider screen the sidebar is open and has this button
				actions={
					isMobile && (
						<ButtonLink to="/reservation/create" size="icon" className="tap-target">
							<PlusIcon />
							<span className="sr-only">Vytvořit rezervaci</span>
						</ButtonLink>
					)
				}
			/>

			{/*  Search and filters  */}
			<div className="flex items-center gap-2">
				<SearchField
					searchValue={search}
					placeholder="Hledat jméno nebo telefon..."
					onSearch={(search) => setFilters({ search, page: 1 })}
				/>
				<ReservationFilters
					sortField={
						<SortField
							columns={LIST_SORT_COLUMNS}
							orderBy={orderBy}
							orderDirection={orderDirection}
							onSortChange={(orderBy, orderDirection) =>
								setFilters({ orderBy, orderDirection, page: 1 })
							}
						/>
					}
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
					onClear={clearFilters}
				/>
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
				{isMobile ? (
					<CompactList>
						{data.reservations.map((item) => (
							<ReservationCompactRow key={item.id} reservation={item} />
						))}
					</CompactList>
				) : (
					<Table>
						<TableHeader>
							<TableRow>
								<SortHead column="name" filters={filters} setFilters={setFilters}>
									Jméno
								</SortHead>
								<TableHead>Stav</TableHead>
								<SortHead column="startDate" filters={filters} setFilters={setFilters}>
									Od
								</SortHead>
								<SortHead column="endDate" filters={filters} setFilters={setFilters}>
									Do
								</SortHead>
								<TableHead>Telefon</TableHead>
								<TableHead>Osoby</TableHead>
								<TableHead>Vybavení</TableHead>
								<SortHead column="createdAt" filters={filters} setFilters={setFilters}>
									Vytvořeno
								</SortHead>
								<RowMenuHead />
							</TableRow>
						</TableHeader>
						<TableBody>
							{data.reservations.map((item) => (
								<ReservationRow reservation={item} key={item.id} showCreatedAt />
							))}
						</TableBody>
					</Table>
				)}
			</ListPanel>
		</div>
	)
}
