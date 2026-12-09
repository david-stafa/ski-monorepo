import * as Sentry from '@sentry/node'
import { initTRPC, TRPCError } from '@trpc/server'
import type * as trpcExpress from '@trpc/server/adapters/express'
import { fromNodeHeaders } from 'better-auth/node'
import superjson from 'superjson'
import { auth } from '../auth'

// created for each request
export const createContext = async ({ req }: trpcExpress.CreateExpressContextOptions) => {
	const session = await auth.api.getSession({
		headers: fromNodeHeaders(req.headers),
	})
	return { user: session?.user ?? null }
}

type Context = Awaited<ReturnType<typeof createContext>>

const t = initTRPC.context<Context>().create({
	transformer: superjson,
})

export const router = t.router
// attachRpcInput stays off: procedure input holds customer data (ADR-0002).
// forceTransaction gives each procedure its own `trpc/<path>` row in Sentry's
// performance views; otherwise they all share the Express mount "GET /api/trpc".
export const publicProcedure = t.procedure.use(
	t.middleware(Sentry.trpcMiddleware({ forceTransaction: true }))
)
export const protectedProcedure = publicProcedure.use(async (opts) => {
	const { ctx } = opts

	if (!ctx.user) {
		throw new TRPCError({ code: 'UNAUTHORIZED' })
	}
	// Staff, not customers, so naming them is allowed (ADR-0002). No email.
	Sentry.setUser({ id: ctx.user.id, username: ctx.user.name })
	return opts.next({
		ctx: {
			user: ctx.user,
		},
	})
})
