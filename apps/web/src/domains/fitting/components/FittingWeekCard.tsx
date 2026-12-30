import { Button } from '@ski-blazek/ui/components/button'
import { Skeleton } from '@ski-blazek/ui/components/skeleton'
import {
	Table,
	TableBody,
	TableCell,
	TableHead,
	TableHeader,
	TableRow,
} from '@ski-blazek/ui/components/table'
import { useIsMobile } from '@ski-blazek/ui/hooks/use-mobile'
import { useQuery } from '@tanstack/react-query'
import { addWeeks, isAfter, parseISO } from 'date-fns'
import { ChevronLeftIcon, ChevronRightIcon } from 'lucide-react'
import { useState } from 'react'
import { Panel } from '~/components/ui/Panel'
import { formatDate, toDateString } from '~/lib/format'
import { trpc } from '~/lib/trpc'
import type { Fitting } from '../fitting.types'
import { FittingCompactWeek } from './FittingCompactWeek'
import { FittingDayGroup } from './FittingDayGroup'

const COLUMN_COUNT = 5

/** Named rather than index-keyed, so the loading rows need no array-index keys. */
const PLACEHOLDER_ROWS = ['first', 'second', 'third']

/** The feed returns the week already sorted by start time, so grouping in one
 * pass keeps the days in order without re-sorting. */
const groupByDate = (fittings: Fitting[]) => {
	const days = new Map<string, Fitting[]>()

	for (const fitting of fittings) {
		const day = days.get(fitting.date)
		if (day) {
			day.push(fitting)
		} else {
			days.set(fitting.date, [fitting])
		}
	}

	return [...days]
}

/**
 * Fitting appointments for one week, read from the ski-reservation app.
 *
 * Those are the slots where customers come in to get measured — separate from
 * this app's own reservations, which cover the rental itself.
 */
export const FittingWeekCard = () => {
	const isMobile = useIsMobile()
	// `undefined` asks the feed for the current week, so the day it rolls over is
	// decided in the upstream app's timezone rather than in the browser's.
	const [week, setWeek] = useState<string | undefined>(undefined)

	const { data, isPending, isError, error } = useQuery(
		trpc.fitting.listWeekly.queryOptions({ week }, { staleTime: 60_000 })
	)

	// Until the first response lands there is no week to step from, so the
	// arrows anchor on today.
	const shiftWeek = (weeks: number) =>
		setWeek(toDateString(addWeeks(data ? parseISO(data.week.from) : new Date(), weeks)))

	// The feed only serves the current week onwards, so stepping back is allowed
	// only while a future week is shown — one whose first day is still ahead.
	const canGoBack = !!data && isAfter(parseISO(data.week.from), new Date())

	return (
		<section className="flex flex-col gap-3">
			<div className="flex items-center justify-between gap-2">
				<div className="flex flex-wrap items-baseline gap-x-3">
					<h2 className="text-base font-semibold">Zkoušení</h2>
					<p className="text-sm text-muted-foreground">
						{data
							? `${formatDate(parseISO(data.week.from))} – ${formatDate(parseISO(data.week.to))}`
							: 'Načítám týden…'}
					</p>
				</div>

				{/* on a phone each button is 36px and reacts to taps on 44px */}
				<div className="flex items-center gap-1 max-md:gap-2 max-md:[&_button]:relative max-md:[&_button]:size-9 max-md:[&_button]:after:absolute max-md:[&_button]:after:-inset-1">
					<Button
						variant="ghost"
						size="icon-sm"
						aria-label="Předchozí týden"
						onClick={() => shiftWeek(-1)}
						disabled={!canGoBack}
					>
						<ChevronLeftIcon className="size-4" />
					</Button>
					<Button
						variant="ghost"
						size="icon-sm"
						aria-label="Další týden"
						onClick={() => shiftWeek(1)}
					>
						<ChevronRightIcon className="size-4" />
					</Button>
				</div>
			</div>

			<Panel>
				{isError ? (
					<p className="py-8 text-center text-sm text-muted-foreground">{error.message}</p>
				) : isMobile ? (
					<FittingCompactWeek days={data && groupByDate(data.reservations)} />
				) : (
					<Table>
						<TableHeader>
							<TableRow>
								<TableHead>Čas</TableHead>
								<TableHead>Jméno</TableHead>
								<TableHead>Osoby</TableHead>
								<TableHead>Telefon</TableHead>
								<TableHead className="w-5">Akce</TableHead>
							</TableRow>
						</TableHeader>
						<TableBody>
							{isPending ? (
								PLACEHOLDER_ROWS.map((row) => (
									<TableRow key={row}>
										<TableCell colSpan={COLUMN_COUNT}>
											<Skeleton className="h-5 w-full" />
										</TableCell>
									</TableRow>
								))
							) : data.reservations.length === 0 ? (
								<TableRow>
									<TableCell colSpan={COLUMN_COUNT} className="h-24 text-center">
										V tomto týdnu nikdo není objednaný.
									</TableCell>
								</TableRow>
							) : (
								groupByDate(data.reservations).map(([date, fittings]) => (
									<FittingDayGroup
										key={date}
										date={date}
										fittings={fittings}
										columnCount={COLUMN_COUNT}
									/>
								))
							)}
						</TableBody>
					</Table>
				)}
			</Panel>
		</section>
	)
}
