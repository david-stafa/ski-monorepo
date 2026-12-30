import type { ReservationKindFilter } from '@ski-blazek/api/schemas'
import type { ReactNode } from 'react'
import { DateRangeFilter } from '~/components/ui/DateRangeFilter'
import { SearchField } from '~/components/ui/SearchField'
import type { DateRangeStrings } from '~/lib/dateRange'
import { ReservationFilters } from './ReservationFilters'

type ReservationListToolbarProps = {
	sortField: ReactNode
	from: string
	to: string
	onRangeChange: (range: DateRangeStrings) => void
	search?: string
	onSearch: (search: string) => void
	kind: ReservationKindFilter
	onKindChange: (kind: ReservationKindFilter) => void
	onClearFilters: () => void
}

/** The toolbar of the counter pages (prep, pick-up, return): date window,
 * search and filters. Stacked on small screens, one row from xl up. */
export const ReservationListToolbar = ({
	sortField,
	from,
	to,
	onRangeChange,
	search,
	onSearch,
	kind,
	onKindChange,
	onClearFilters,
}: ReservationListToolbarProps) => (
	<div className="flex flex-col justify-between gap-4 xl:flex-row">
		<DateRangeFilter from={from} to={to} onRangeChange={onRangeChange} className="xl:order-2" />

		<div className="flex flex-1 gap-2">
			<SearchField
				searchValue={search}
				placeholder="Hledat jméno nebo telefon..."
				onSearch={onSearch}
			/>
			<ReservationFilters
				sortField={sortField}
				kind={kind}
				onKindChange={onKindChange}
				onClear={onClearFilters}
			/>
		</div>
	</div>
)
