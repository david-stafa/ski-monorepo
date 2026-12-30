import { TableCell, TableRow } from '@ski-blazek/ui/components/table'
import { cn } from '@ski-blazek/ui/lib/utils'
import { format, isPast, parseISO } from 'date-fns'
import { cs } from 'date-fns/locale'
import { PlusCircleIcon } from 'lucide-react'
import { ButtonLink } from '~/components/ui/button-link'
import { PhoneNumber } from '~/components/ui/PhoneNumber'
import type { Fitting } from '../fitting.types'

type FittingDayGroupProps = {
	date: string
	fittings: Fitting[]
	columnCount: number
}

export const FittingDayGroup = ({ date, fittings, columnCount }: FittingDayGroupProps) => {
	const isOver = (fitting: Fitting) => isPast(parseISO(`${date}T${fitting.endTime}`))

	return (
		<>
			<TableRow className="bg-muted/50 hover:bg-muted/50">
				<TableCell colSpan={columnCount} className="font-medium">
					{/* the feed's `date` is already a Prague calendar date, so parse it as
				    plain local time rather than as an instant */}
					{format(parseISO(date), 'EEEE d. M.', { locale: cs })}
				</TableCell>
			</TableRow>

			{fittings.map((fitting) => (
				<TableRow
					key={fitting.id}
					className={cn('hover:bg-muted/20', isOver(fitting) && 'text-muted-foreground')}
				>
					<TableCell className="whitespace-nowrap tabular-nums">
						{fitting.startTime}–{fitting.endTime}
					</TableCell>
					<TableCell>
						{fitting.firstName} {fitting.lastName}
					</TableCell>
					<TableCell className="tabular-nums">{fitting.peopleCount}</TableCell>
					<TableCell className="whitespace-nowrap">
						<PhoneNumber phone={fitting.phone} />
					</TableCell>
					<TableCell>
						<ButtonLink
							size="sm"
							to="/reservation/create"
							search={{
								phoneNumber: fitting.phone,
								name: `${fitting.firstName} ${fitting.lastName}`,
								seasonal: fitting.isSeasonal,
							}}
							variant={isOver(fitting) ? 'outline' : 'default'}
						>
							<PlusCircleIcon />
							Vytvořit rezervaci
						</ButtonLink>
					</TableCell>
				</TableRow>
			))}
		</>
	)
}
