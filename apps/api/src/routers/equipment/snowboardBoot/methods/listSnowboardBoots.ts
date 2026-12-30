import { prisma } from '@ski-blazek/db'
import type { Prisma } from '@ski-blazek/db/browser'
import type { GetSnowboardBootInput } from '../../../../schemas/snowboardBoot'
import {
	archivedWhere,
	articleNumberOrderBy,
	articleNumberSearchFilter,
	bootLengthSearch,
	checkedWhere,
	genderWhere,
	lastCheckedOrderBy,
	propertyWhere,
} from '../../_shared/lib/equipmentListQuery'

export const listSnowboardBoots = async ({
	page,
	itemsPerPage,
	orderBy,
	orderDirection,
	search,
	checkedFilter,
	archivedFilter,
	genderFilter,
	kidsFilter,
	boaFilter,
}: GetSnowboardBootInput) => {
	const searchWhere: Prisma.SnowboardBootWhereInput = search
		? {
				OR: [
					{ brand: { contains: search, mode: 'insensitive' } },
					{ model: { contains: search, mode: 'insensitive' } },
					{ length: { equals: bootLengthSearch(search) } },
					...articleNumberSearchFilter(search),
				],
			}
		: {}

	/*  The filters, AND-ed on top of the search.  */
	const where: Prisma.SnowboardBootWhereInput = {
		...searchWhere,
		gender: genderWhere(genderFilter),
		isKids: propertyWhere(kidsFilter),
		isBoa: propertyWhere(boaFilter),
		equipmentItem: { ...checkedWhere(checkedFilter), ...archivedWhere(archivedFilter) },
	}

	const orderByClause: Prisma.SnowboardBootOrderByWithRelationInput[] = [
		...(orderBy === 'articleNumber'
			? articleNumberOrderBy(orderDirection)
			: orderBy === 'lastCheckedAt'
				? lastCheckedOrderBy(orderDirection)
				: [{ [orderBy]: orderDirection }]),
		/*  Last key, always unique: without it Postgres is free to reorder rows that
		    tie on the sort column, so writing to one (ticking it off during an
		    inventura) makes it jump within its group — and across pages.  */
		{ id: 'asc' },
	]

	const [snowboardBoots, totalCount] = await prisma.$transaction([
		prisma.snowboardBoot.findMany({
			where,
			select: {
				id: true,
				brand: true,
				model: true,
				length: true,
				isBoa: true,
				isKids: true,
				gender: true,
				equipmentItemId: true,
				equipmentItem: {
					select: {
						lastCheckedAt: true,
						retiredAt: true,
						articleGroup: true,
						articleNumber: true,
					},
				},
			},
			skip: (page - 1) * itemsPerPage,
			take: itemsPerPage,
			orderBy: orderByClause,
		}),

		prisma.snowboardBoot.count({
			where,
		}),
	])

	return {
		snowboardBoots,
		totalCount,
	}
}
