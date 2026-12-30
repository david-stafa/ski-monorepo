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
import { useIsMobile } from '@ski-blazek/ui/hooks/use-mobile'
import { cn } from '@ski-blazek/ui/lib/utils'
import { useSuspenseQuery } from '@tanstack/react-query'
import { createFileRoute, Link, useNavigate } from '@tanstack/react-router'
import { startOfDay } from 'date-fns'
import { CompactList, CompactRow } from '~/components/ui/CompactRow'
import { PageHeader } from '~/components/ui/PageHeader'
import { Panel } from '~/components/ui/Panel'
import { PhoneNumber } from '~/components/ui/PhoneNumber'
import { EquipmentPropertyTags } from '~/domains/equipment/_shared/components/badges/EquipmentPropertyTags'
import { EquipmentDetailActions } from '~/domains/equipment/_shared/components/EquipmentDetailActions'
import { equipmentIdentity } from '~/domains/equipment/_shared/helpers/equipmentIdentity'
import { EQUIPMENT_LISTS } from '~/domains/equipment/_shared/helpers/equipmentLists'
import { equipmentSecondary } from '~/domains/equipment/_shared/helpers/equipmentSecondary'
import { toEquipmentRow } from '~/domains/equipment/_shared/helpers/toEquipmentRow'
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
	const isMobile = useIsMobile()

	const {
		data: { equipmentItem, reservations },
	} = useSuspenseQuery(
		trpc.equipment.equipmentItem.findReservations.queryOptions({ id: equipmentId })
	)

	const equipment = toEquipmentRow(equipmentItem)

	// Reservations come newest first, so the last one not yet over is the next one.
	const today = startOfDay(new Date())
	const upcoming = reservations.filter((item) => item.endDate >= today)
	const nextReservation = upcoming.at(-1)

	return (
		<div className="flex flex-col gap-4">
			<PageHeader
				back={EQUIPMENT_LISTS[equipmentItem.type]}
				title={
					<span className={cn(equipmentItem.retiredAt && 'text-muted-foreground')}>
						<span className="mr-1 rounded-md bg-muted px-2 py-0.5 text-lg font-medium whitespace-nowrap tabular-nums">
							{equipment && equipmentIdentity(equipment)}
						</span>{' '}
						{equipment?.row.brand}{' '}
						<span className="text-muted-foreground">{equipment?.row.model}</span>
					</span>
				}
				badges={
					<>
						{equipment && <EquipmentPropertyTags equipment={equipment} />}
						{equipmentItem.retiredAt && (
							<Badge variant="outline">Archivováno {formatDate(equipmentItem.retiredAt)}</Badge>
						)}
					</>
				}
				meta={equipment && equipmentSecondary(equipment)}
				actions={<EquipmentDetailActions equipmentItem={equipmentItem} />}
			/>

			{/*  The three things asked at the counter: how busy, when next, seen this season  */}
			<dl className="mb-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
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

			<h2 className="text-base font-semibold">Historie rezervací</h2>
			<Panel>
				{isMobile && reservations.length === 0 ? (
					<p className="px-4 py-14 text-center text-sm text-muted-foreground">
						Toto vybavení zatím nebylo rezervováno.
					</p>
				) : isMobile ? (
					<CompactList>
						{reservations.map((item) => (
							<CompactRow
								key={item.id}
								// Past reservations step back here too.
								className={item.endDate < today ? 'text-muted-foreground' : undefined}
								title={
									<Link
										to="/reservation/$reservationId"
										params={{ reservationId: item.reservation.id }}
										className="truncate font-semibold"
									>
										{item.reservation.name}
									</Link>
								}
								badge={<ReservationStatusBadge status={item.status} />}
							>
								<p className="text-muted-foreground">
									{formatWeekdayRange(item.startDate, item.endDate)}
								</p>
								<div className="self-end">
									<PhoneNumber phone={item.reservation.phoneNumber} withIcon />
								</div>
							</CompactRow>
						))}
					</CompactList>
				) : (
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
										// Past reservations stay listed but step back behind the coming ones.
										// As tall as the rows of the lists, which get their height from RowMenuCell.
										className={cn(
											'h-14 cursor-pointer',
											item.endDate < today && 'text-muted-foreground'
										)}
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
				)}
			</Panel>
		</div>
	)
}

type FactProps = {
	label: string
	value: React.ReactNode
	hint?: React.ReactNode
}

const Fact = ({ label, value, hint }: FactProps) => (
	<Panel className="px-4 py-3">
		<dt className="text-xs text-muted-foreground">{label}</dt>
		<dd className="mt-1 truncate text-lg font-semibold">{value}</dd>
		{hint && <dd className="truncate text-sm text-muted-foreground">{hint}</dd>}
	</Panel>
)
