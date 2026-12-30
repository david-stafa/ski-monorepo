import { TableCell, TableRow } from '@ski-blazek/ui/components/table'
import { cn } from '@ski-blazek/ui/lib/utils'
import { PhoneNumber } from '~/components/ui/PhoneNumber'
import type { Fitting } from '../fitting.types'
import { formatFittingDay, isFittingOver } from '../fittingDay'
import { CreateFromFittingButton } from './CreateFromFittingButton'

type FittingDayGroupProps = {
	date: string
	fittings: Fitting[]
	columnCount: number
}

export const FittingDayGroup = ({ date, fittings, columnCount }: FittingDayGroupProps) => (
	<>
		<TableRow className="bg-muted/50 hover:bg-muted/50">
			<TableCell colSpan={columnCount} className="font-medium">
				{formatFittingDay(date)}
			</TableCell>
		</TableRow>

		{fittings.map((fitting) => (
			<TableRow
				key={fitting.id}
				className={cn('hover:bg-muted/20', isFittingOver(fitting) && 'text-muted-foreground')}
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
					<CreateFromFittingButton fitting={fitting} />
				</TableCell>
			</TableRow>
		))}
	</>
)
