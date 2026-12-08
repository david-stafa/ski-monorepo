import * as Sentry from '@sentry/react'
import type { AnyRouter } from '@tanstack/react-router'
import { TRPCClientError } from '@trpc/client'

// Set only for the Railway production build: dev sends nothing.
const dsn = import.meta.env.VITE_SENTRY_DSN as string | undefined
const apiOrigin = (import.meta.env.VITE_API_URL as string) || 'http://localhost:3001'

export const initSentry = (router: AnyRouter) => {
	if (!dsn) return

	Sentry.init({
		dsn,
		// release comes from the Sentry Vite plugin, which injects the commit SHA
		integrations: [
			Sentry.tanstackRouterBrowserTracingIntegration(router),
			Sentry.replayIntegration(),
		],
		tracesSampleRate: 1.0,
		tracePropagationTargets: [apiOrigin],
		replaysSessionSampleRate: 0,
		replaysOnErrorSampleRate: 1.0,
		dataCollection: {
			cookies: false,
			httpHeaders: false,
			httpBodies: [],
			urlQueryParams: false,
		},
		// Failed tRPC calls are reported by the API; network blips also surface
		// as TRPCClientError, so they're dropped here too.
		beforeSend: (event, hint) => (hint.originalException instanceof TRPCClientError ? null : event),
		// Query strings hold tRPC input and list search text, which can be customer
		// names (ADR-0002). Breadcrumb URLs aren't covered by `urlQueryParams`.
		beforeBreadcrumb: (breadcrumb) => {
			const data = breadcrumb.data
			if (!data) return breadcrumb
			for (const key of ['url', 'from', 'to']) {
				if (typeof data[key] === 'string') data[key] = data[key].split('?')[0]
			}
			return breadcrumb
		},
	})
}

export const setSentryUser = (user: { id: string; name: string } | null) => {
	Sentry.setUser(user ? { id: user.id, username: user.name } : null)
}
