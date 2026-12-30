import { isChecked } from '@ski-blazek/api/schemas'
import { Badge } from '@ski-blazek/ui/components/badge'
import {
	Table,
	TableBody,
	TableCell,
	TableHead,
	TableHeader,
	TableRow,
} from '@ski-blazek/ui/components/table'
import { TypographyH1 } from '@ski-blazek/ui/components/typography'
import { cn } from '@ski-blazek/ui/lib/utils'
import { useSuspenseQuery } from '@tanstack/react-query'
import { createFileRoute, Link, useNavigate } from '@tanstack/react-router'
import { startOfDay } from 'date-fns'
import { PhoneNumber } from '~/components/ui/PhoneNumber'
import { EquipmentFlagBadges } from '~/domains/equipment/_shared/components/badges/EquipmentBadges'
import { EquipmentDetailActions } from '~/domains/equipment/_shared/components/EquipmentDetailActions'
import { EQUIPMENT_TYPE_LABELS } from '~/domains/equipment/_shared/helpers/equipmentLabels'
import { equipmentSize } from '~/domains/equipment/_shared/helpers/equipmentSize'
import { formatArticleNumber } from '~/domains/equipment/_shared/helpers/formatArticleNumber'
import { ReservationStatusBadge } from '~/domains/reservation/components/ReservationStatusBadge'
import { formatDate, formatWeekdayRange } from '~/lib/format'
import { trpc } from '~/lib/trpc'

export const Route = createFileRoute('/_authenticated/equipment_/$equipmentId/')({
	loader: async ({ context, params }) =>
		context.queryClient.ensureQueryData(
			context.trpc.equipment.equipmentItem.findReservations.queryOptions({
				id: params.equipmentId,
			})
		),
	component: RouteComponent,
})

function RouteComponent() {
	const { equipmentId } = Route.useParams()
	const navigate = useNavigate()

	const {
		data: { equipmentItem, reservations },
	} = useSuspenseQuery(
		trpc.equipment.equipmentItem.findReservations.queryOptions({ id: equipmentId })
	)

	// Exactly one detail row is filled, whatever the type — see `types.ts`.
	const detail =
		equipmentItem.ski ??
		equipmentItem.snowboard ??
		equipmentItem.skiBoot ??
		equipmentItem.snowboardBoot ??
		equipmentItem.helmet

	// Bookings come newest first, so the last one not yet over is the next one.
	const today = startOfDay(new Date())
	const upcoming = reservations.filter((item) => item.endDate >= today)
	const nextReservation = upcoming.at(-1)

	const size = equipmentSize(equipmentItem)

	return (
		<div>
			{/*  Type and actions, the name across the full width, then what it is  */}
			<section className="mb-6 flex flex-col gap-3">
				<div className="flex items-center justify-between gap-3">
					<div className="flex flex-wrap items-center gap-2">
						<span className="text-sm font-medium tracking-wider text-muted-foreground uppercase">
							{EQUIPMENT_TYPE_LABELS[equipmentItem.type]}
						</span>
						{equipmentItem.retiredAt && (
							<Badge variant="outline">Archivováno {formatDate(equipmentItem.retiredAt)}</Badge>
						)}
					</div>
					<EquipmentDetailActions equipmentItem={equipmentItem} />
				</div>

				<TypographyH1 className={cn(equipmentItem.retiredAt && 'text-muted-foreground')}>
					{detail?.brand}
					{detail?.model && (
						<span className="ml-3 font-semibold text-muted-foreground">{detail.model}</span>
					)}
				</TypographyH1>

				{/*  Number and size are what staff look for, so they get tiles  */}
				<div className="mt-1 flex flex-wrap items-center gap-2">
					<HeaderTile label="Číslo" value={formatArticleNumber(equipmentItem)} />
					{size && <HeaderTile label={size.label} value={size.value} />}
					<EquipmentFlagBadges
						item={equipmentItem}
						className="ml-1 grid grid-flow-col grid-rows-[auto_auto] gap-1.5 *:h-6 *:w-full"
					/>
				</div>
			</section>

			{/*  The three things asked at the counter: how busy, when next, seen this season  */}
			<dl className="mb-8 grid grid-cols-1 gap-3 sm:grid-cols-3">
				<Fact label="Rezervací celkem" value={reservations.length} />
				<Fact
					label="Nejbližší rezervace"
					value={nextReservation ? nextReservation.reservation.name : 'Žádná'}
					hint={
						nextReservation &&
						formatWeekdayRange(nextReservation.startDate, nextReservation.endDate)
					}
				/>
				<Fact
					label="Inventura"
					value={isChecked(equipmentItem.lastCheckedAt) ? 'Zkontrolováno' : 'Nezkontrolováno'}
					hint={
						equipmentItem.lastCheckedAt
							? `Naposledy ${formatDate(equipmentItem.lastCheckedAt)}`
							: 'Ještě nikdy'
					}
				/>
			</dl>

			<h2 className="mb-3 text-xl font-semibold tracking-tight">Historie rezervací</h2>
			<div className="overflow-hidden rounded-xl border">
				<Table>
					<TableHeader>
						<TableRow>
							<TableHead>Jméno</TableHead>
							<TableHead>Stav</TableHead>
							<TableHead>Termín</TableHead>
							<TableHead>Telefon</TableHead>
						</TableRow>
					</TableHeader>
					<TableBody>
						{reservations.length === 0 ? (
							<TableRow>
								<TableCell colSpan={4} className="h-40 text-center text-muted-foreground">
									Toto vybavení zatím nebylo rezervováno.
								</TableCell>
							</TableRow>
						) : (
							reservations.map((item) => (
								<TableRow
									key={item.id}
									// Past bookings stay listed but step back behind the coming ones.
									className={cn('cursor-pointer', item.endDate < today && 'text-muted-foreground')}
									onClick={() =>
										navigate({
											to: '/reservation/$reservationId',
											params: { reservationId: item.reservation.id },
										})
									}
								>
									<TableCell className="font-medium">
										<Link
											to="/reservation/$reservationId"
											params={{ reservationId: item.reservation.id }}
											// or the row would open it a second time
											onClick={(event) => event.stopPropagation()}
										>
											{item.reservation.name}
										</Link>
									</TableCell>
									<TableCell>
										<ReservationStatusBadge status={item.status} />
									</TableCell>
									<TableCell>{formatWeekdayRange(item.startDate, item.endDate)}</TableCell>
									<TableCell>
										<PhoneNumber phone={item.reservation.phoneNumber} />
									</TableCell>
								</TableRow>
							))
						)}
					</TableBody>
				</Table>
			</div>
		</div>
	)
}

type FactProps = {
	label: string
	value: React.ReactNode
	hint?: React.ReactNode
}

const Fact = ({ label, value, hint }: FactProps) => (
	<div className="rounded-xl border px-4 py-3">
		<dt className="text-xs text-muted-foreground">{label}</dt>
		<dd className="mt-1 truncate text-lg font-semibold">{value}</dd>
		{hint && <dd className="truncate text-sm text-muted-foreground">{hint}</dd>}
	</div>
)

const HeaderTile = ({ label, value }: { label: string; value: string }) => (
	<div className="flex flex-col gap-0.5 rounded-xl bg-muted px-4 py-2">
		<span className="text-xs font-medium text-muted-foreground">{label}</span>
		<span className="text-xl leading-tight font-bold tabular-nums sm:text-2xl">{value}</span>
	</div>
)
