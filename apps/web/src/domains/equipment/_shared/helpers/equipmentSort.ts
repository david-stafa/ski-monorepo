import type { SortColumn } from '~/components/ui/SortField'

/*  What the equipment lists can be sorted by on a phone, same as the column
    titles of their tables. Each list picks the ones it has.  */

export const SORT_BY_ARTICLE_NUMBER: SortColumn<'articleNumber'> = {
	value: 'articleNumber',
	label: 'Číslo',
	asc: 'od nejnižšího',
	desc: 'od nejvyššího',
}

export const SORT_BY_LENGTH: SortColumn<'length'> = {
	value: 'length',
	label: 'Délka',
	asc: 'od nejkratší',
	desc: 'od nejdelší',
}

export const SORT_BY_BRAND: SortColumn<'brand'> = {
	value: 'brand',
	label: 'Značka',
	asc: 'A–Z',
	desc: 'Z–A',
}

export const SORT_BY_MODEL: SortColumn<'model'> = {
	value: 'model',
	label: 'Model',
	asc: 'A–Z',
	desc: 'Z–A',
}

/** Not A–Z: colours are stored and sorted under their English names. */
export const SORT_BY_COLOR: SortColumn<'color'> = {
	value: 'color',
	label: 'Barva',
	asc: 'vzestupně',
	desc: 'sestupně',
}

/** Only during a stock check, which is when its column is in the table. */
export const SORT_BY_LAST_CHECKED: SortColumn<'lastCheckedAt'> = {
	value: 'lastCheckedAt',
	label: 'Inventura',
	asc: 'nejstarší',
	desc: 'nejnovější',
}
