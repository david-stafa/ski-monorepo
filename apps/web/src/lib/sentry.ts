import * as Sentry from '@sentry/react'
import type { AnyRouter } from '@tanstack/react-router'
import { TRPCClientError } from '@trpc/client'
import { apiOrigin } from './apiOrigin'

// Set only for the Railway production build: dev sends nothing.
const dsn = import.meta.env.VITE_SENTRY_DSN as string | undefined

const withoutQuery = (url: string) => url.split('?')[0]

export const initSentry = (router: AnyRouter) => {
	if (!dsn) return

	Sentry.init({
		dsn,
		// release comes from the Sentry Vite plugin, which injects the commit SHA

		// No session replay: it records page and link addresses with their query strings,
		// which can hold customer names and phone numbers (ADR-0002)
		integrations: [Sentry.tanstackRouterBrowserTracingIntegration(router)],
		tracesSampleRate: 1.0,
		tracePropagationTargets: [apiOrigin],
		dataCollection: {
			userInfo: false,
			cookies: false,
			httpHeaders: false,
			httpBodies: [],
			urlQueryParams: false,
		},
		// Network blips on the shop's Wi-Fi, as each browser words them (substring match)
		ignoreErrors: [
			'Failed to fetch',
			'Load failed',
			'NetworkError when attempting to fetch resource',
			'Importing a module script failed',
			'error loading dynamically imported module',
		],
		// Failed tRPC calls are reported by the API
		beforeSend: (event, hint) => (hint.originalException instanceof TRPCClientError ? null : event),
		// Query strings hold tRPC input and list search text, which can be customer
		// names (ADR-0002). `urlQueryParams` already removes them;
		// this is a second guard, since data once sent can't be taken back.
		beforeBreadcrumb: (breadcrumb) => {
			const data = breadcrumb.data
			if (typeof data?.url === 'string') data.url = withoutQuery(data.url)
			if (typeof data?.from === 'string') data.from = withoutQuery(data.from)
			if (typeof data?.to === 'string') data.to = withoutQuery(data.to)
			return breadcrumb
		},
	})
}

export const setSentryUser = (user: { id: string; name: string } | null) => {
	Sentry.setUser(user ? { id: user.id, username: user.name } : null)
}
