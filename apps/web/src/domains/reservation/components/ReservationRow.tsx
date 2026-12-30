import { TableCell, TableRow } from '@ski-blazek/ui/components/table'
import { Tooltip, TooltipContent, TooltipTrigger } from '@ski-blazek/ui/components/tooltip'
import { cn } from '@ski-blazek/ui/lib/utils'
import { Link, useNavigate } from '@tanstack/react-router'
import { PhoneNumber } from '~/components/ui/PhoneNumber'
import { PropertyTag } from '~/components/ui/PropertyTag'
import { formatDate } from '~/lib/format'
import type { ReservationListItem } from '../reservation.types'
import { FlagsOrStatus } from './FlagBadges'
import { ReservationActions } from './ReservationActions'
import { ReservationStatusBadge } from './ReservationStatusBadge'

type ReservationRowProps = {
	reservation: ReservationListItem
	/** The counter pages open the reservation in a drawer to work through a
	 * queue. Without it, as on the main list, the row opens the detail page and
	 * the name is a real link to it, so it can still open in a new tab. */
	onOpen?: () => void
	/** Only the main list has the Vytvořeno column. */
	showCreatedAt?: boolean
}

const nameClass = 'inline-block max-w-56 cursor-pointer truncate align-middle font-medium'

export const ReservationRow = ({ reservation, onOpen, showCreatedAt }: ReservationRowProps) => {
	const navigate = useNavigate()
	const openDetail = () =>
		navigate({ to: '/reservation/$reservationId', params: { reservationId: reservation.id } })

	return (
		<TableRow className={cn('cursor-pointer', onOpen && 'h-14')} onClick={onOpen ?? openDetail}>
			{/* its own menu, not a click on the row */}
			<TableCell onClick={(event) => event.stopPropagation()}>
				<ReservationActions reservation={reservation} />
			</TableCell>
			<TableCell>
				{/* not a `title` attribute: Sentry records those with every click (ADR-0002) */}
				<Tooltip>
					<TooltipTrigger
						delay={500}
						className={nameClass}
						render={
							onOpen ? (
								// no handler of its own: its click reaches the row, which opens the drawer
								<button type="button" />
							) : (
								<Link
									to="/reservation/$reservationId"
									params={{ reservationId: reservation.id }}
									// or the row would open it a second time
									onClick={(event) => event.stopPropagation()}
								/>
							)
						}
					>
						{reservation.name}
					</TooltipTrigger>
					<TooltipContent>{reservation.name}</TooltipContent>
				</Tooltip>
				{reservation.seasonal && (
					<span className="ml-2">
						<PropertyTag>Sezónní</PropertyTag>
					</span>
				)}
			</TableCell>
			<TableCell>
				<FlagsOrStatus
					flags={reservation}
					direction="col"
					status={<ReservationStatusBadge status={reservation.status} />}
				/>
			</TableCell>
			<TableCell>{formatDate(reservation.startDate)}</TableCell>
			<TableCell>{formatDate(reservation.endDate)}</TableCell>
			<TableCell>
				<PhoneNumber phone={reservation.phoneNumber} />
			</TableCell>
			<TableCell>{reservation._count.people}</TableCell>
			<TableCell>{reservation._count.reservationItems}</TableCell>
			{showCreatedAt && <TableCell>{formatDate(reservation.createdAt)}</TableCell>}
		</TableRow>
	)
}
