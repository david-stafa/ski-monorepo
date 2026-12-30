import type { GetReservationsInput } from '@ski-blazek/api/schemas'
import {
	Table,
	TableBody,
	TableHead,
	TableHeader,
	TableHeadSortable,
	TableRow,
} from '@ski-blazek/ui/components/table'
import { useIsMobile } from '@ski-blazek/ui/hooks/use-mobile'
import { useSuspenseQuery } from '@tanstack/react-query'
import { createFileRoute } from '@tanstack/react-router'
import { useState } from 'react'
import { CompactList } from '~/components/ui/CompactRow'
import { ListPanel } from '~/components/ui/ListPanel'
import { PageHeader } from '~/components/ui/PageHeader'
import { SortField } from '~/components/ui/SortField'
import { ReservationCompactRow } from '~/domains/reservation/components/ReservationCompactRow'
import { ReservationListToolbar } from '~/domains/reservation/components/ReservationListToolbar'
import { ReservationRow } from '~/domains/reservation/components/ReservationRow'
import { ReservationStepDrawer } from '~/domains/reservation/components/ReservationStepDrawer'
import { COUNTER_SORT_COLUMNS } from '~/domains/reservation/helpers/reservationSort'
import { SHEET_STEPS } from '~/domains/reservation/helpers/sheetSteps'
import { pickUpSearchSchema, toListInput } from '~/domains/reservation/pickUpSearch'
import { useFilters } from '~/hooks/useFilter'
import { trpc } from '~/lib/trpc'

export const Route = createFileRoute('/_authenticated/reservation/pick-up')({
	validateSearch: pickUpSearchSchema,
	loaderDeps: ({ search }) => toListInput(search),
	loader: async ({ context, deps }) =>
		context.queryClient.ensureQueryData(context.trpc.reservation.list.queryOptions(deps)),
	component: RouteComponent,
})

function RouteComponent() {
	const isMobile = useIsMobile()
	const { filters, setFilters } = useFilters(Route.id)
	const [openId, setOpenId] = useState<string | null>(null)
	const { page, itemsPerPage, orderBy, orderDirection, search, kind, from, to } = filters
	// the date window is not a filter here: the page always has one
	const isFiltered = Boolean(search) || kind !== 'all'
	const clearFilters = () => setFilters({ search: undefined, kind: 'all', page: 1 })

	const handleFilterClick = (nextOrderBy: GetReservationsInput['orderBy']) => {
		setFilters({
			orderBy: nextOrderBy,
			orderDirection: nextOrderBy === orderBy && orderDirection === 'asc' ? 'desc' : 'asc',
			page: 1,
		})
	}

	/*  Reservations starting inside the selected window, or flagged from before it  */
	const { data } = useSuspenseQuery(trpc.reservation.list.queryOptions(toListInput(filters)))

	return (
		// one gap spaces the whole page: the components themselves carry no margins
		<div className="flex flex-col gap-4">
			<PageHeader title="Výdej" />

			<ReservationListToolbar
				sortField={
					<SortField
						columns={COUNTER_SORT_COLUMNS}
						orderBy={orderBy}
						orderDirection={orderDirection}
						onSortChange={(orderBy, orderDirection) =>
							setFilters({ orderBy, orderDirection, page: 1 })
						}
					/>
				}
				from={from}
				to={to}
				onRangeChange={(range) => setFilters({ ...range, page: 1 })}
				search={search}
				onSearch={(search) => setFilters({ search, page: 1 })}
				kind={kind}
				onKindChange={(kind) => setFilters({ kind, page: 1 })}
				onClearFilters={clearFilters}
			/>

			{/*  Table — a row opens the gear that has to leave the rack in the drawer  */}
			<ListPanel
				page={page}
				itemsPerPage={itemsPerPage}
				totalCount={data.totalCount}
				onItemsPerPageChange={(itemsPerPage) => setFilters({ itemsPerPage, page: 1 })}
				emptyText={
					isFiltered
						? 'Žádné rezervace neodpovídají filtrům.'
						: 'V tomto období nikdo nevyzvedává vybavení.'
				}
				onClearFilters={isFiltered ? clearFilters : undefined}
			>
				{isMobile ? (
					<CompactList>
						{data.reservations.map((item) => (
							<ReservationCompactRow
								key={item.id}
								reservation={item}
								onOpen={() => setOpenId(item.id)}
							/>
						))}
					</CompactList>
				) : (
					<Table>
						<TableHeader>
							<TableRow>
								<TableHead className="w-10" />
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
							</TableRow>
						</TableHeader>
						<TableBody>
							{data.reservations.map((item) => (
								<ReservationRow
									key={item.id}
									reservation={item}
									onOpen={() => setOpenId(item.id)}
								/>
							))}
						</TableBody>
					</Table>
				)}
			</ListPanel>

			<ReservationStepDrawer
				reservationId={openId}
				step={SHEET_STEPS.pickUp}
				onClose={() => setOpenId(null)}
			/>
		</div>
	)
}
