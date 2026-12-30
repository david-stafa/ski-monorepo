import { BanIcon } from 'lucide-react'
import { ConfirmDialog } from '~/components/ui/ConfirmDialog'
import { Panel } from '~/components/ui/Panel'
import { formatWeekdayRange } from '~/lib/format'
import type { ReservationListItem } from '../reservation.types'
import { useCancelReservation } from '../reservationQueries'

type CancelReservationDialogProps = {
	open: boolean
	onOpenChange: (open: boolean) => void
	// the list row as it is, or the detail page's reservation counted the same way
	reservation: Pick<ReservationListItem, 'id' | 'name' | 'startDate' | 'endDate' | '_count'>
}

export const CancelReservationDialog = ({
	open,
	onOpenChange,
	reservation,
}: CancelReservationDialogProps) => {
	const cancelReservation = useCancelReservation()

	return (
		<ConfirmDialog
			open={open}
			onOpenChange={onOpenChange}
			title="Zrušit tuto rezervaci?"
			description="Vybavení se uvolní pro ostatní. Nejde to vzít zpět."
			confirmLabel="Zrušit rezervaci"
			confirmIcon={<BanIcon />}
			destructive
			onConfirm={() => cancelReservation.mutate({ id: reservation.id })}
		>
			<Panel className="bg-transparent px-3.5 py-3">
				<p className="font-medium wrap-break-word">{reservation.name}</p>
				<p className="text-muted-foreground">
					{formatWeekdayRange(reservation.startDate, reservation.endDate)} · Osob:{' '}
					{reservation._count.people} · Vybavení: {reservation._count.reservationItems}
				</p>
			</Panel>
		</ConfirmDialog>
	)
}
