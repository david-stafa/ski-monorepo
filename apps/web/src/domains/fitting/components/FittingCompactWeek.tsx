import { Skeleton } from '@ski-blazek/ui/components/skeleton'
import { CompactList, CompactRow } from '~/components/ui/CompactRow'
import { PhoneNumber } from '~/components/ui/PhoneNumber'
import type { Fitting } from '../fitting.types'
import { formatFittingDay, isFittingOver } from '../fittingDay'
import { CreateFromFittingButton } from './CreateFromFittingButton'

type FittingCompactWeekProps = {
	/** Each day with its appointments, or undefined while they load. */
	days?: [date: string, fittings: Fitting[]][]
}

/** The table of `FittingWeekCard` for a phone. */
export const FittingCompactWeek = ({ days }: FittingCompactWeekProps) => {
	if (!days) {
		return (
			<div className="flex flex-col gap-3 p-3">
				<Skeleton className="h-5 w-full" />
				<Skeleton className="h-5 w-full" />
				<Skeleton className="h-5 w-full" />
			</div>
		)
	}

	if (days.length === 0) {
		return <p className="px-3 py-9 text-center text-sm">V tomto týdnu nikdo není objednaný.</p>
	}

	return days.map(([date, fittings]) => (
		<FittingCompactDay key={date} date={date} fittings={fittings} />
	))
}

type FittingCompactDayProps = {
	date: string
	fittings: Fitting[]
}

const FittingCompactDay = ({ date, fittings }: FittingCompactDayProps) => (
	<section className="border-t first:border-t-0">
		<h3 className="border-b bg-muted/50 p-3 text-sm font-medium">{formatFittingDay(date)}</h3>
		<CompactList>
			{fittings.map((fitting) => (
				<CompactRow
					key={fitting.id}
					className={isFittingOver(fitting) ? 'text-muted-foreground' : undefined}
					title={
						<span className="truncate font-semibold">
							{fitting.firstName} {fitting.lastName}
						</span>
					}
					badge={
						<span className="tabular-nums">
							{fitting.startTime}–{fitting.endTime}
						</span>
					}
				>
					<div className="flex items-center justify-between gap-2">
						<span className="text-muted-foreground">Osob: {fitting.peopleCount}</span>
						<PhoneNumber phone={fitting.phone} withIcon />
					</div>
					{/* the margin keeps its tap area clear of the phone number's */}
					<div className="mt-3">
						<CreateFromFittingButton fitting={fitting} />
					</div>
				</CompactRow>
			))}
		</CompactList>
	</section>
)
