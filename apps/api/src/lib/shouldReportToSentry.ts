import { TRPCError } from '@trpc/server'

// Every other tRPC code is an expected outcome (expired session, bad input,
// not found, reservation conflict), not a bug.
export const shouldReportToSentry = (error: unknown): boolean => {
	if (error instanceof TRPCError) return error.code === 'INTERNAL_SERVER_ERROR'
	return true
}
