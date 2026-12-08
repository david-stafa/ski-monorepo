// Loaded with `node --import` before the server, so Sentry can hook express and
// @trpc/server, which tsup leaves outside the bundle.
// SENTRY_DSN is set only in Railway production: dev and tests send nothing.
import * as Sentry from '@sentry/node'
import { shouldReportToSentry } from './lib/shouldReportToSentry'

const dsn = process.env.SENTRY_DSN

if (dsn) {
	Sentry.init({
		dsn,
		release: process.env.RAILWAY_GIT_COMMIT_SHA,
		environment: process.env.NODE_ENV,
		tracesSampleRate: 1.0,
		// ADR-0002: no customer data or credentials. tRPC GET requests carry the
		// procedure input in the query string, and bound Prisma parameters and stack
		// frame variables hold customer data.
		dataCollection: {
			userInfo: false,
			cookies: false,
			httpHeaders: false,
			httpBodies: [],
			urlQueryParams: false,
			databaseQueryData: false,
			stackFrameVariables: false,
		},
		// ADR-0002: API logs can contain fitting-system responses that name credentials.
		integrations: (defaults) => defaults.filter((integration) => integration.name !== 'Console'),
		beforeSend: (event, hint) => (shouldReportToSentry(hint.originalException) ? event : null),
	})
}
