import type { GetReservationsInput } from '@ski-blazek/api/schemas'
import type { SortColumn } from '~/components/ui/SortField'

type ReservationSortColumn = SortColumn<GetReservationsInput['orderBy']>

/** What the counter pages can be sorted by on a phone, same as their column titles. */
export const COUNTER_SORT_COLUMNS: ReservationSortColumn[] = [
	{ value: 'startDate', label: 'Od', asc: 'nejdříve', desc: 'nejpozději' },
	{ value: 'endDate', label: 'Do', asc: 'nejdříve', desc: 'nejpozději' },
	{ value: 'name', label: 'Jméno', asc: 'A–Z', desc: 'Z–A' },
]

/** The main list can also be sorted by when the reservation was made. */
export const LIST_SORT_COLUMNS: ReservationSortColumn[] = [
	{ value: 'createdAt', label: 'Vytvořeno', asc: 'nejstarší', desc: 'nejnovější' },
	...COUNTER_SORT_COLUMNS,
]
