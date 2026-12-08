import { TRPCError } from '@trpc/server'
import { describe, expect, it } from 'vitest'
import { shouldReportToSentry } from './shouldReportToSentry'

describe('shouldReportToSentry', () => {
	it('reports an internal server error', () => {
		expect(shouldReportToSentry(new TRPCError({ code: 'INTERNAL_SERVER_ERROR' }))).toBe(true)
	})

	it.each(['UNAUTHORIZED', 'BAD_REQUEST', 'NOT_FOUND', 'PRECONDITION_FAILED', 'CONFLICT'] as const)(
		'does not report %s',
		(code) => {
			expect(shouldReportToSentry(new TRPCError({ code }))).toBe(false)
		}
	)

	it('reports an error that is not a tRPC error', () => {
		expect(shouldReportToSentry(new Error('crash'))).toBe(true)
	})
})
