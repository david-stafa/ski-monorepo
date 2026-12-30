import { Table, TableBody, TableHead, TableHeader, TableRow } from '@ski-blazek/ui/components/table'
import { useIsMobile } from '@ski-blazek/ui/hooks/use-mobile'
import { useSuspenseQuery } from '@tanstack/react-query'
import { useState } from 'react'
import { CompactList } from '~/components/ui/CompactRow'
import { ListPanel } from '~/components/ui/ListPanel'
import { PageHeader } from '~/components/ui/PageHeader'
import { RowMenuHead } from '~/components/ui/RowMenu'
import { SortField } from '~/components/ui/SortField'
import { SortHead } from '~/components/ui/SortHead'
import { trpc } from '~/lib/trpc'
import { type CounterSearch, toListInput } from '../counterSearch'
import { COUNTER_SORT_COLUMNS } from '../helpers/reservationSort'
import type { SheetStep } from '../helpers/sheetSteps'
import { ReservationCompactRow } from './ReservationCompactRow'
import { ReservationListToolbar } from './ReservationListToolbar'
import { ReservationRow } from './ReservationRow'
import { ReservationStepDrawer } from './ReservationStepDrawer'

type CounterPageProps = {
	title: string
	/** Shown when nobody is due in the selected week. */
	emptyText: string
	/** The one step the drawer makes on this page. */
	step: SheetStep
	filters: CounterSearch
	/*  Method syntax on purpose: each page's own `setFilters` has a narrower
	    `dateMode`.  */
	setFilters(filters: Partial<CounterSearch>): void
}

/** Příprava, Výdej and Vrácení: one week of reservations, and a drawer that
 * makes that page's step. */
export const CounterPage = ({ title, emptyText, step, filters, setFilters }: CounterPageProps) => {
	const isMobile = useIsMobile()
	const [openId, setOpenId] = useState<string | null>(null)
	const { page, itemsPerPage, orderBy, orderDirection, search, kind, from, to } = filters
	// the date window is not a filter here: the page always has one
	const isFiltered = Boolean(search) || kind !== 'all'
	const clearFilters = () => setFilters({ search: undefined, kind: 'all', page: 1 })

	const { data } = useSuspenseQuery(trpc.reservation.list.queryOptions(toListInput(filters)))

	return (
		// one gap spaces the whole page: the components themselves carry no margins
		<div className="flex flex-col gap-4">
			<PageHeader title={title} />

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

			{/*  Table — a row opens the gear waiting for this step in the drawer  */}
			<ListPanel
				page={page}
				itemsPerPage={itemsPerPage}
				totalCount={data.totalCount}
				onItemsPerPageChange={(itemsPerPage) => setFilters({ itemsPerPage, page: 1 })}
				emptyText={isFiltered ? 'Žádné rezervace neodpovídají filtrům.' : emptyText}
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
								<RowMenuHead />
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

			<ReservationStepDrawer reservationId={openId} step={step} onClose={() => setOpenId(null)} />
		</div>
	)
}
