import { Link } from '@tanstack/react-router'
import { CompactRow } from '~/components/ui/CompactRow'
import { PhoneNumber } from '~/components/ui/PhoneNumber'
import { formatDate } from '~/lib/format'
import type { ReservationListItem } from '../reservation.types'
import { FlagsOrStatus } from './FlagBadges'
import { ReservationActions } from './ReservationActions'
import { ReservationStatusBadge } from './ReservationStatusBadge'

type ReservationCompactRowProps = {
	reservation: ReservationListItem
	/** Opens the drawer on the counter pages. Without it the row is a link to the
	 * detail page. */
	onOpen?: () => void
}

/** `ReservationRow` for a phone. */
export const ReservationCompactRow = ({ reservation, onOpen }: ReservationCompactRowProps) => {
	const { latePrep, missedPickup, overdue } = reservation
	// "Připravit dnes" never comes with another flag
	const hasMoreFlags = [latePrep, missedPickup, overdue].filter(Boolean).length > 1

	const status = (
		<FlagsOrStatus
			flags={reservation}
			direction="row"
			status={<ReservationStatusBadge status={reservation.status} />}
		/>
	)

	return (
		<CompactRow
			title={
				onOpen ? (
					<button type="button" onClick={onOpen} className="truncate font-semibold">
						{reservation.name}
					</button>
				) : (
					<Link
						to="/reservation/$reservationId"
						params={{ reservationId: reservation.id }}
						className="truncate font-semibold"
					>
						{reservation.name}
					</Link>
				)
			}
			// more than one would leave no room for the name
			badge={!hasMoreFlags && status}
			menu={<ReservationActions reservation={reservation} />}
		>
			{hasMoreFlags && status}
			<p className="text-muted-foreground tabular-nums">
				{formatDate(reservation.startDate)} – {formatDate(reservation.endDate)}
				{reservation.seasonal && ' · Sezónní'}
			</p>
			<div className="flex items-center justify-between gap-2">
				<span className="text-muted-foreground">
					Osob: {reservation._count.people} · Vybavení: {reservation._count.reservationItems}
				</span>
				<PhoneNumber phone={reservation.phoneNumber} withIcon />
			</div>
		</CompactRow>
	)
}
