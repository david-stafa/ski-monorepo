import type { ReservationKindFilter } from '@ski-blazek/api/schemas'
import type { ReservationStatus } from '@ski-blazek/db/browser'
import {
	Select,
	SelectContent,
	SelectGroup,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from '@ski-blazek/ui/components/select'
import type { ReactNode } from 'react'
import { DateFilter } from '~/components/ui/DateFilter'
import { FilterField, FilterPopover } from '~/components/ui/FilterPopover'
import { RESERVATION_STATUS_META, RESERVATION_STATUS_OPTIONS } from '../helpers/reservationStatus'

const KIND_ITEMS: { value: ReservationKindFilter; label: string }[] = [
	{ value: 'all', label: 'Všechny typy' },
	{ value: 'seasonal', label: 'Sezónní' },
	{ value: 'regular', label: 'Běžná' },
]

type ReservationFiltersProps = {
	/** The `SortField`, first in the popup. */
	sortField: ReactNode
	kind: ReservationKindFilter
	onKindChange: (kind: ReservationKindFilter) => void
	/** Leave both status props out on a page whose status is fixed (prep).
	 * An empty list means no status filter. */
	statuses?: ReservationStatus[]
	onStatusesChange?: (statuses: ReservationStatus[]) => void
	/** Leave the date props out on a page with its own date window (the
	 * counter pages). Undefined means that end is open. */
	from?: string
	to?: string
	onFromChange?: (from: string | undefined) => void
	onToChange?: (to: string | undefined) => void
	onClear: () => void
}

/** The ticked statuses in dropdown order rather than click order, so the same
 * choice always gives the same URL. */
const inDropdownOrder = (statuses: ReservationStatus[]) =>
	RESERVATION_STATUS_OPTIONS.map((option) => option.value).filter((status) =>
		statuses.includes(status)
	)

export const ReservationFilters = ({
	sortField,
	kind,
	onKindChange,
	statuses,
	onStatusesChange,
	from,
	to,
	onFromChange,
	onToChange,
	onClear,
}: ReservationFiltersProps) => {
	const activeCount = [statuses?.length, kind !== 'all', from, to].filter(Boolean).length

	return (
		<FilterPopover activeCount={activeCount} onClear={onClear}>
			{sortField}

			{onStatusesChange && (
				<FilterField label="Stav" htmlFor="status">
					<Select
						id="status"
						multiple
						items={RESERVATION_STATUS_OPTIONS}
						value={statuses ?? []}
						onValueChange={(value) => onStatusesChange(inDropdownOrder(value))}
					>
						<SelectTrigger className="w-full" size="sm">
							<SelectValue>
								{(value: ReservationStatus[]) =>
									value.length === 0
										? 'Všechny stavy'
										: value.map((status) => RESERVATION_STATUS_META[status].label).join(', ')
								}
							</SelectValue>
						</SelectTrigger>
						<SelectContent>
							<SelectGroup>
								{RESERVATION_STATUS_OPTIONS.map((item) => (
									<SelectItem key={item.value} value={item.value}>
										{item.label}
									</SelectItem>
								))}
							</SelectGroup>
						</SelectContent>
					</Select>
				</FilterField>
			)}

			<FilterField label="Typ" htmlFor="kind">
				<Select
					id="kind"
					items={KIND_ITEMS}
					value={kind}
					onValueChange={(value) => onKindChange(value as ReservationKindFilter)}
				>
					<SelectTrigger className="w-full" size="sm">
						<SelectValue />
					</SelectTrigger>
					<SelectContent>
						<SelectGroup>
							{KIND_ITEMS.map((item) => (
								<SelectItem key={item.value} value={item.value}>
									{item.label}
								</SelectItem>
							))}
						</SelectGroup>
					</SelectContent>
				</Select>
			</FilterField>

			{onFromChange && (
				<FilterField label="Od" htmlFor="from">
					<DateFilter id="from" value={from} onValueChange={onFromChange} />
				</FilterField>
			)}

			{onToChange && (
				<FilterField label="Do" htmlFor="to">
					<DateFilter id="to" value={to} onValueChange={onToChange} />
				</FilterField>
			)}
		</FilterPopover>
	)
}
