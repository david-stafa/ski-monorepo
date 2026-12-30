import { Button } from '@ski-blazek/ui/components/button'
import {
	Dialog,
	DialogClose,
	DialogContent,
	DialogDescription,
	DialogFooter,
	DialogHeader,
	DialogTitle,
} from '@ski-blazek/ui/components/dialog'
import { BanIcon, TriangleAlertIcon } from 'lucide-react'
import { formatDate } from '~/lib/format'
import type { ReservationListItem } from '../reservation.types'
import { useCancelReservation } from '../reservationQueries'

type CancelReservationDialogProps = {
	open: boolean
	onOpenChange: (open: boolean) => void
	// the list row as it is, or the detail page's reservation counted the same way
	reservation: Pick<ReservationListItem, 'id' | 'name' | 'startDate' | 'endDate' | '_count'>
	// an extra sentence under the description
	note?: string
	onSuccess?: () => void
}

export const CancelReservationDialog = ({
	open,
	onOpenChange,
	reservation,
	note,
	onSuccess,
}: CancelReservationDialogProps) => {
	const cancelReservation = useCancelReservation()

	const handleCancel = () => {
		cancelReservation.mutate({ id: reservation.id }, { onSuccess })
		onOpenChange(false)
	}

	return (
		<Dialog open={open} onOpenChange={onOpenChange}>
			<DialogContent>
				<DialogHeader>
					<DialogTitle className="flex items-center gap-2">
						<TriangleAlertIcon className="size-5 text-destructive" />
						Opravdu chcete zrušit tuto rezervaci?
					</DialogTitle>
					<DialogDescription>
						Zrušením se uvolní veškeré rezervované vybavení. Tato akce je nevratná.
						{note && ` ${note}`}
					</DialogDescription>
				</DialogHeader>

				<div className="text-sm">
					<p className="font-medium">{reservation.name}</p>
					<p className="text-muted-foreground">
						{formatDate(reservation.startDate)} – {formatDate(reservation.endDate)} ·{' '}
						{reservation._count.people} osob · {reservation._count.reservationItems} kusů vybavení
					</p>
				</div>

				<DialogFooter>
					<DialogClose render={<Button variant="outline" />}>Zpět</DialogClose>
					<Button variant="destructive" onClick={handleCancel}>
						<BanIcon className="size-4" />
						Zrušit rezervaci
					</Button>
				</DialogFooter>
			</DialogContent>
		</Dialog>
	)
}
