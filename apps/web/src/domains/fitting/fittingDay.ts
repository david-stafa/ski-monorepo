import { format, isPast, parseISO } from 'date-fns'
import { cs } from 'date-fns/locale'
import type { Fitting } from './fitting.types'

export const isFittingOver = (fitting: Fitting) =>
	isPast(parseISO(`${fitting.date}T${fitting.endTime}`))

/** The feed's `date` is already a Prague calendar date, so it is parsed as
 * plain local time rather than as an instant. */
export const formatFittingDay = (date: string) =>
	format(parseISO(date), 'EEEE d. M.', { locale: cs })
