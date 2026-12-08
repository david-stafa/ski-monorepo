import type { AppRouter } from '@ski-blazek/api/trpc'
import { QueryClient } from '@tanstack/react-query'
import { createTRPCClient, httpBatchLink } from '@trpc/client'
import type { inferRouterOutputs } from '@trpc/server'
import { createTRPCOptionsProxy } from '@trpc/tanstack-react-query'
import superjson from 'superjson'
import { apiOrigin } from './apiOrigin'

export const queryClient = new QueryClient()

const trpcUrl = `${apiOrigin.replace(/\/$/, '')}/api/trpc`

const trpcClient = createTRPCClient<AppRouter>({
	links: [
		httpBatchLink({
			url: trpcUrl,
			transformer: superjson,
			fetch(url, options) {
				return fetch(url, {
					...options,
					credentials: 'include',
				})
			},
		}),
	],
})

export const trpc = createTRPCOptionsProxy<AppRouter>({
	client: trpcClient,
	queryClient,
})

export type Outputs = inferRouterOutputs<AppRouter>
