import { protectedProcedure, router } from './_context'
import { equipmentRouter } from './equipment/equipment'
import { fittingRouter } from './fitting/fitting'
import { personRouter } from './person/person'
import { reservationRouter } from './reservation/reservation'
import { reservationItemRouter } from './reservationItem/reservationItem'

export const appRouter = router({
	equipment: equipmentRouter,
	reservation: reservationRouter,
	person: personRouter,
	reservationItem: reservationItemRouter,
	fitting: fittingRouter,
	// TEMPORARY: production check for Sentry (MY-31), reverted right after
	sentryTest: protectedProcedure.query(() => {
		throw new Error(`Sentry test error API ${Date.now()}`)
	}),
})

// Export only the type of a router!
// This prevents us from importing server code on the client.
export type AppRouter = typeof appRouter
