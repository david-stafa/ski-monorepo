import type { Prisma } from '@ski-blazek/db/browser'
import type { ArchivedFilter } from '../../../../schemas/equipmentItem'
import type { GenderFilter, PropertyFilter } from '../../../../schemas/equipmentProperty'
import { seasonStart } from '../../../../schemas/season'
import type { CheckedFilter } from '../../../../schemas/stockCheck'

/**
 * Search and sort helpers shared by the equipment lists. Article numbers live
 * on `EquipmentItem`, so the boot and helmet lists reach them through the same
 * relation filter — keeping the parsing here is what stops them from disagreeing
 * about what `26.86` means. Skis and snowboards go by length and don't show the
 * number, so their search leaves it out.
 */

type SortOrder = 'asc' | 'desc'

/**
 * A length to match exactly, or `undefined` to skip the filter. For the `Int`
 * length columns — skis and snowboards — so whole numbers only: handing Prisma
 * a `165.5` for an `Int` field is a validation error, not an empty result.
 */
export const wholeNumberSearch = (search: string) =>
	/^\d+$/.test(search.trim()) ? Number(search.trim()) : undefined

/**
 * The same thing for the boots, whose `length` is a `Float`, so a half size is
 * searchable as itself: `26.5` finds the 26.5s. A comma works too — that is
 * what a Czech keyboard puts under the fingers.
 */
export const bootLengthSearch = (search: string) => {
	const trimmed = search.trim().replace(',', '.')

	return /^\d+(\.\d+)?$/.test(trimmed) ? Number(trimmed) : undefined
}

/**
 * A sticker as staff type it: `26.86` for a boot, or a bare `86`. A bare number
 * deliberately matches the sequence in any pool — someone reading `86` off a
 * boot without noting the size still finds it.
 */
export const parseArticleSearch = (search: string) => {
	const trimmed = search.trim()

	const sticker = /^(\d+)\.(\d+)$/.exec(trimmed)

	if (sticker) {
		return {
			articleGroup: Number(sticker[1]),
			articleNumber: Number(sticker[2]),
		}
	}

	return /^\d+$/.test(trimmed) ? { articleNumber: Number(trimmed) } : null
}

/**
 * Spread into a list method's `OR`. Empty when the search isn't number-shaped,
 * so a text search stays a text search.
 */
export const articleNumberSearchFilter = (search: string) => {
	const parsed = parseArticleSearch(search)

	return parsed ? [{ equipmentItem: parsed }] : []
}

/**
 * Sticker order: pool first, then sequence within it, so size-26 boots list as
 * 26.1, 26.2, 26.10 rather than interleaving with the 27s. `articleGroup` is
 * always null for the types that carry a plain number, which makes the first
 * key a no-op for them.
 */
export const articleNumberOrderBy = (orderDirection: SortOrder) => [
	{ equipmentItem: { articleGroup: orderDirection } },
	{ equipmentItem: { articleNumber: orderDirection } },
]

/**
 * Relation filter for the inventory list, so "nezkontrolováno" means the same
 * thing in all five lists. `all` yields an empty object, which Prisma ignores —
 * callers can spread it unconditionally.
 */
export const checkedWhere = (filter: CheckedFilter): Prisma.EquipmentItemWhereInput => {
	if (filter === 'checked') return { lastCheckedAt: { gte: seasonStart() } }

	if (filter === 'unchecked')
		return { OR: [{ lastCheckedAt: null }, { lastCheckedAt: { lt: seasonStart() } }] }

	return {}
}

/**
 * Sort by the stock-check date. Like `articleNumber` it lives on the parent, so
 * it can't go through the plain `[{ [orderBy]: orderDirection }]` path.
 *
 * `nulls` is set explicitly rather than left to Postgres, whose default flips
 * with the direction. Never-checked items are the oldest thing there is, so
 * ascending puts them first — the ones still to find — and descending last.
 */
export const lastCheckedOrderBy = (orderDirection: SortOrder) => [
	{
		equipmentItem: {
			lastCheckedAt: {
				sort: orderDirection,
				nulls: orderDirection === 'asc' ? ('first' as const) : ('last' as const),
			},
		},
	},
]

/**
 * Relation filter for the archive. Retired stock stays in the database for its
 * history, so the lists hide it unless asked — `all` yields an empty object,
 * which Prisma ignores, and merges cleanly with `checkedWhere`.
 */
export const archivedWhere = (filter: ArchivedFilter): Prisma.EquipmentItemWhereInput => {
	if (filter === 'active') return { retiredAt: null }

	if (filter === 'archived') return { retiredAt: { not: null } }

	return {}
}

/**
 * Values for the property columns, which sit on each type's own table. To
 * Prisma `undefined` means "don't filter", while `null` matches unisex.
 */
export const genderWhere = (filter: GenderFilter) => {
	if (filter === 'all') return undefined

	return filter === 'UNISEX' ? null : filter
}

export const propertyWhere = (filter: PropertyFilter) => {
	if (filter === 'all') return undefined

	return filter === 'only'
}
