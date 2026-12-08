import { createServer } from 'node:http'
import type { AddressInfo } from 'node:net'
import { afterAll, describe, expect, it } from 'vitest'

let nextResponse = { status: 200, body: '' }

const fittingSystem = createServer((_request, response) => {
	response.writeHead(nextResponse.status, { 'content-type': 'application/json' })
	response.end(nextResponse.body)
})
await new Promise<void>((resolve) => fittingSystem.listen(0, 'localhost', resolve))
afterAll(() => fittingSystem.close())

// config.ts reads these once, when it is first imported, so they must be set
// before the router is loaded — hence the dynamic import instead of a static one.
const { port } = fittingSystem.address() as AddressInfo
process.env.FITTING_API_URL = `http://localhost:${port}`
process.env.FITTING_API_KEY = 'test-key'
const { caller } = await import('../../../test/helpers')

// Successful responses are cached per week, so every case asks for its own week.
describe('fitting.listWeekly', () => {
	it('returns the week the fitting system sends', async () => {
		const fittingWeek = {
			week: { from: '2026-12-28', to: '2027-01-03', timeZone: 'Europe/Prague' },
			count: 1,
			reservations: [
				{
					id: 'fitting-1',
					firstName: 'Jana',
					lastName: 'Nováková',
					phone: '+420 602 123 456',
					peopleCount: 2,
					date: '2026-12-28',
					startTime: '09:00',
					endTime: '09:15',
					startDate: '2026-12-28T08:00:00Z',
					endDate: '2026-12-28T08:15:00Z',
					isSeasonal: false,
				},
			],
		}
		nextResponse = { status: 200, body: JSON.stringify(fittingWeek) }

		expect(await caller.fitting.listWeekly({ week: '2026-12-28' })).toEqual(fittingWeek)
	})

	it('fails as an internal error when the fitting system rejects our API key', async () => {
		nextResponse = { status: 401, body: '{"error":"Invalid API key"}' }

		await expect(caller.fitting.listWeekly({ week: '2027-01-04' })).rejects.toMatchObject({
			code: 'INTERNAL_SERVER_ERROR',
			message: 'Rezervace se nepodařilo načíst.',
		})
	})

	it('fails as an internal error when the fitting system itself fails', async () => {
		nextResponse = { status: 500, body: 'Internal Server Error' }

		await expect(caller.fitting.listWeekly({ week: '2027-01-11' })).rejects.toMatchObject({
			code: 'INTERNAL_SERVER_ERROR',
			message: 'Rezervace se nepodařilo načíst.',
		})
	})

	it('fails as an internal error when the fitting system sends an unexpected shape', async () => {
		nextResponse = { status: 200, body: '{"reservations":"not a list"}' }

		await expect(caller.fitting.listWeekly({ week: '2027-01-18' })).rejects.toMatchObject({
			code: 'INTERNAL_SERVER_ERROR',
		})
	})
})
