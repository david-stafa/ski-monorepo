import { canCancel, canEdit, nextStatus } from '@ski-blazek/api/schemas'
import { Button } from '@ski-blazek/ui/components/button'
import {
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuItem,
	DropdownMenuSeparator,
	DropdownMenuTrigger,
} from '@ski-blazek/ui/components/dropdown-menu'
import { useSuspenseQuery } from '@tanstack/react-query'
import { createFileRoute, Link } from '@tanstack/react-router'
import {
	ArrowRightIcon,
	BanIcon,
	EllipsisVerticalIcon,
	PencilIcon,
	PlusCircleIcon,
} from 'lucide-react'
import { useState } from 'react'
import { PageHeader } from '~/components/ui/PageHeader'
import { PhoneNumber } from '~/components/ui/PhoneNumber'
import { PropertyTag } from '~/components/ui/PropertyTag'
import { CancelReservationDialog } from '~/domains/reservation/components/CancelReservationDialog'
import { FlagBadges } from '~/domains/reservation/components/FlagBadges'
import { Note } from '~/domains/reservation/components/Note'
import { PrefillReservationDialog } from '~/domains/reservation/components/PrefillReservationDialog'
import { ReservationPersonCard } from '~/domains/reservation/components/ReservationPersonCard'
import { ReservationStepper } from '~/domains/reservation/components/ReservationStepper'
import {
	NEXT_STEP_ACTION_LABELS,
	RESERVATION_STATUS_META,
} from '~/domains/reservation/helpers/reservationStatus'
import { getPersonUnits } from '~/domains/reservation/helpers/stepUnits'
import { useBulkStep } from '~/domains/reservation/reservationQueries'
import { formatWeekdayRange, itemsWord } from '~/lib/format'
import { trpc } from '~/lib/trpc'

export const Route = createFileRoute('/_authenticated/reservation_/$reservationId/')({
	loader: async ({ context, params }) =>
		context.queryClient.ensureQueryData(
			context.trpc.reservation.get.queryOptions({ id: params.reservationId })
		),
	component: RouteComponent,
})

function RouteComponent() {
	const { reservationId } = Route.useParams()
	const bulk = useBulkStep()
	const [cancelOpen, setCancelOpen] = useState(false)
	const [prefillOpen, setPrefillOpen] = useState(false)

	const { data: reservation } = useSuspenseQuery(
		trpc.reservation.get.queryOptions({ id: reservationId })
	)

	const items = reservation.people.flatMap((person) => person.reservationItems)
	// Cancelled people stay on the page, but a step never moves them.
	const units = reservation.people.flatMap(getPersonUnits)
	// "→ … vše" moves what holds the family back: everything at its rolled-up
	// status, so what's further along is left alone and nothing skips a step
	const next = nextStatus(reservation.status)
	const toMove = units.filter((unit) => unit.status === reservation.status)
	// only while nothing on it has been picked up
	const cancellable = canCancel(reservation.status, [
		...reservation.people.map((person) => person.status),
		...items.map((item) => item.status),
	])

	return (
		<div className="flex flex-col gap-4">
			<PageHeader
				back={{ to: '/reservation', label: 'Rezervace' }}
				title={reservation.name}
				badges={
					<>
						{reservation.seasonal && <PropertyTag>Sezónní</PropertyTag>}
						<FlagBadges flags={reservation} />
					</>
				}
				meta={
					<>
						<PhoneNumber phone={reservation.phoneNumber} /> ·{' '}
						{formatWeekdayRange(reservation.startDate, reservation.endDate)}
					</>
				}
				actions={
					<>
						{next && toMove.length > 0 && (
							<Button
								disabled={bulk.isPending}
								onClick={() =>
									bulk.run({
										reservationId: reservation.id,
										units: toMove,
										direction: 'forward',
										title: `${RESERVATION_STATUS_META[next].label}: ${toMove.length} ${itemsWord(toMove.length)}`,
									})
								}
							>
								{NEXT_STEP_ACTION_LABELS[next]} vše
								<ArrowRightIcon data-icon="inline-end" />
							</Button>
						)}
						{/* always there: prefilling works from any reservation, cancelled ones too */}
						<DropdownMenu>
							<DropdownMenuTrigger
								render={<Button variant="outline" size="icon" aria-label="Další akce" />}
							>
								<EllipsisVerticalIcon />
							</DropdownMenuTrigger>
							<DropdownMenuContent align="end" className="w-fit">
								{canEdit(reservation.status) && (
									<DropdownMenuItem
										render={
											<Link
												to="/reservation/$reservationId/edit"
												params={{ reservationId: reservation.id }}
											/>
										}
									>
										<PencilIcon />
										Upravit
									</DropdownMenuItem>
								)}
								<DropdownMenuItem onClick={() => setPrefillOpen(true)}>
									<PlusCircleIcon />
									Vytvořit předvyplněnou
								</DropdownMenuItem>
								{/* only while nothing on it has been picked up */}
								{cancellable && (
									<>
										<DropdownMenuSeparator />
										<DropdownMenuItem variant="destructive" onClick={() => setCancelOpen(true)}>
											<BanIcon />
											Zrušit rezervaci
										</DropdownMenuItem>
									</>
								)}
							</DropdownMenuContent>
						</DropdownMenu>
					</>
				}
			/>

			{/*  Where the whole family is  */}
			<ReservationStepper units={units} current={reservation.status} />

			{/* mounted only while open, so each open starts from the default selection */}
			{prefillOpen && (
				<PrefillReservationDialog
					open={prefillOpen}
					onOpenChange={setPrefillOpen}
					reservation={reservation}
				/>
			)}

			<CancelReservationDialog
				open={cancelOpen}
				onOpenChange={setCancelOpen}
				reservation={{
					...reservation,
					_count: { people: reservation.people.length, reservationItems: items.length },
				}}
			/>

			{reservation.note && (
				<Note note={reservation.note} className="rounded-2xl bg-input/50 px-3 py-2" />
			)}

			{/*  People — the whole record, cancelled ones included  */}
			<div className="space-y-3">
				{reservation.people.length === 0 ? (
					<p className="text-sm text-muted-foreground">
						K této rezervaci nejsou přiřazeny žádné osoby.
					</p>
				) : (
					reservation.people.map((person) => (
						<ReservationPersonCard key={person.id} person={person} />
					))
				)}
			</div>
		</div>
	)
}
