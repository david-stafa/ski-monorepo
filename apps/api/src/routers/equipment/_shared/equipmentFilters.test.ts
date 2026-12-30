import { beforeEach, describe, expect, it } from 'vitest'
import { caller } from '../../../../test/helpers'

/* Each piece is named by its model, so a test reads as the list of what it expects. */

const createSki = (model: string, properties: Partial<SkiProperties> = {}) =>
	caller.equipment.ski.create({
		brand: 'Atomic',
		model,
		length: 170,
		isOld: false,
		isVIP: false,
		isKids: false,
		gender: null,
		...properties,
	})

type SkiProperties = {
	brand: string
	isOld: boolean
	isVIP: boolean
	isKids: boolean
	gender: 'MALE' | 'FEMALE' | null
}

type SkiFilters = Parameters<typeof caller.equipment.ski.list>[0]

const listSkiModels = async (filters: SkiFilters) => {
	const { skis } = await caller.equipment.ski.list({ orderBy: 'model', ...filters })
	return skis.map((ski) => ski.model)
}

describe('ski list filters', () => {
	beforeEach(async () => {
		await createSki('Men', { gender: 'MALE' })
		await createSki('Old', { isOld: true })
		await createSki('VIP women', { isVIP: true, gender: 'FEMALE' })
		await createSki('Kids', { isKids: true })
	})

	it('shows everything by default', async () => {
		expect(await listSkiModels({})).toEqual(['Kids', 'Men', 'Old', 'VIP women'])
	})

	it('filters by gender', async () => {
		expect(await listSkiModels({ genderFilter: 'MALE' })).toEqual(['Men'])
		expect(await listSkiModels({ genderFilter: 'FEMALE' })).toEqual(['VIP women'])
	})

	it('finds unisex skis, which have no gender', async () => {
		expect(await listSkiModels({ genderFilter: 'UNISEX' })).toEqual(['Kids', 'Old'])
	})

	it('filters by older', async () => {
		expect(await listSkiModels({ oldFilter: 'only' })).toEqual(['Old'])
		expect(await listSkiModels({ oldFilter: 'without' })).toEqual(['Kids', 'Men', 'VIP women'])
	})

	it('filters by VIP', async () => {
		expect(await listSkiModels({ vipFilter: 'only' })).toEqual(['VIP women'])
		expect(await listSkiModels({ vipFilter: 'without' })).toEqual(['Kids', 'Men', 'Old'])
	})

	it('filters by kids', async () => {
		expect(await listSkiModels({ kidsFilter: 'only' })).toEqual(['Kids'])
		expect(await listSkiModels({ kidsFilter: 'without' })).toEqual(['Men', 'Old', 'VIP women'])
	})

	it('combines filters', async () => {
		expect(await listSkiModels({ genderFilter: 'UNISEX', kidsFilter: 'without' })).toEqual(['Old'])
	})

	it('combines a filter with search, and counts every page in the total', async () => {
		await createSki('Kids Head 1', { brand: 'Head', isKids: true })
		await createSki('Kids Head 2', { brand: 'Head', isKids: true })
		await createSki('Adult Head', { brand: 'Head' })

		const { skis, totalCount } = await caller.equipment.ski.list({
			search: 'head',
			kidsFilter: 'only',
			orderBy: 'model',
			itemsPerPage: 1,
			page: 2,
		})

		expect(skis.map((ski) => ski.model)).toEqual(['Kids Head 2'])
		expect(totalCount).toBe(2)
	})

	it('refuses to sort by a property', async () => {
		await expect(
			// @ts-expect-error not a sort column any more
			caller.equipment.ski.list({ orderBy: 'isVIP' })
		).rejects.toMatchObject({ code: 'BAD_REQUEST' })
	})
})

describe('the other lists', () => {
	it('filters ski boots by gender and kids', async () => {
		const boot = { brand: 'Salomon', length: 26.5, color: null }
		await caller.equipment.skiBoot.create({
			...boot,
			model: 'Girls',
			isKids: true,
			gender: 'FEMALE',
		})
		await caller.equipment.skiBoot.create({ ...boot, model: 'Unisex', isKids: false, gender: null })

		const women = await caller.equipment.skiBoot.list({ genderFilter: 'FEMALE' })
		const unisex = await caller.equipment.skiBoot.list({ genderFilter: 'UNISEX' })
		const kids = await caller.equipment.skiBoot.list({ kidsFilter: 'only' })
		const adult = await caller.equipment.skiBoot.list({ kidsFilter: 'without' })

		expect(women.skiBoots.map((item) => item.model)).toEqual(['Girls'])
		expect(unisex.skiBoots.map((item) => item.model)).toEqual(['Unisex'])
		expect(kids.skiBoots.map((item) => item.model)).toEqual(['Girls'])
		expect(adult.skiBoots.map((item) => item.model)).toEqual(['Unisex'])
	})

	it('filters snowboard boots by gender and kids', async () => {
		const boot = { brand: 'Burton', length: 26.5, isBoa: false }
		await caller.equipment.snowboardBoot.create({
			...boot,
			model: 'Girls',
			isKids: true,
			gender: 'FEMALE',
		})
		await caller.equipment.snowboardBoot.create({
			...boot,
			model: 'Unisex',
			isKids: false,
			gender: null,
		})

		const women = await caller.equipment.snowboardBoot.list({ genderFilter: 'FEMALE' })
		const unisex = await caller.equipment.snowboardBoot.list({ genderFilter: 'UNISEX' })
		const kids = await caller.equipment.snowboardBoot.list({ kidsFilter: 'only' })
		const adult = await caller.equipment.snowboardBoot.list({ kidsFilter: 'without' })

		expect(women.snowboardBoots.map((item) => item.model)).toEqual(['Girls'])
		expect(unisex.snowboardBoots.map((item) => item.model)).toEqual(['Unisex'])
		expect(kids.snowboardBoots.map((item) => item.model)).toEqual(['Girls'])
		expect(adult.snowboardBoots.map((item) => item.model)).toEqual(['Unisex'])
	})

	it('filters snowboards by gender', async () => {
		const board = { brand: 'Burton', length: 156 }
		await caller.equipment.snowboard.create({ ...board, model: 'Women', gender: 'FEMALE' })
		await caller.equipment.snowboard.create({ ...board, model: 'Unisex', gender: null })

		const women = await caller.equipment.snowboard.list({ genderFilter: 'FEMALE' })
		const unisex = await caller.equipment.snowboard.list({ genderFilter: 'UNISEX' })

		expect(women.snowboards.map((item) => item.model)).toEqual(['Women'])
		expect(unisex.snowboards.map((item) => item.model)).toEqual(['Unisex'])
	})

	it('filters helmets by gender', async () => {
		const helmet = {
			brand: 'Uvex',
			size: null,
			circumferenceMin: null,
			circumferenceMax: null,
			color: 'black',
			description: null,
			withIntegratedGoggles: false,
		}
		await caller.equipment.helmet.create({ ...helmet, model: 'Women', gender: 'FEMALE' })
		await caller.equipment.helmet.create({ ...helmet, model: 'Unisex', gender: null })

		const women = await caller.equipment.helmet.list({ genderFilter: 'FEMALE' })
		const unisex = await caller.equipment.helmet.list({ genderFilter: 'UNISEX' })

		expect(women.helmets.map((item) => item.model)).toEqual(['Women'])
		expect(unisex.helmets.map((item) => item.model)).toEqual(['Unisex'])
	})
})

describe('searching by a number', () => {
	it('finds skis and snowboards by length, not by their article number', async () => {
		const ski = await createSki('Ski')
		const board = await caller.equipment.snowboard.create({
			brand: 'Burton',
			model: 'Board',
			length: 156,
			gender: null,
		})
		const searchSkis = async (search: string) =>
			(await caller.equipment.ski.list({ search })).totalCount
		const searchSnowboards = async (search: string) =>
			(await caller.equipment.snowboard.list({ search })).totalCount

		expect(await searchSkis('170')).toBe(1)
		expect(await searchSkis(String(ski.equipmentItem.articleNumber))).toBe(0)
		expect(await searchSnowboards('156')).toBe(1)
		expect(await searchSnowboards(String(board.equipmentItem.articleNumber))).toBe(0)
	})
})

describe('stock sweep', () => {
	it('archives every unchecked item of the type, whatever its properties', async () => {
		// a new item counts as checked
		await createSki('Checked')
		const kids = await createSki('Kids', { isKids: true })
		const adult = await createSki('Adult')
		for (const { equipmentItem } of [kids, adult]) {
			await caller.equipment.equipmentItem.setChecked({ id: equipmentItem.id, checked: false })
		}

		const preview = await caller.equipment.equipmentItem.previewStockSweep({ type: 'SKI' })
		const { count } = await caller.equipment.equipmentItem.archiveUnchecked({ type: 'SKI' })

		expect(preview.map((item) => item.label)).toEqual(['Atomic Kids 170', 'Atomic Adult 170'])
		expect(count).toBe(2)
		expect(await listSkiModels({})).toEqual(['Checked'])
	})
})
