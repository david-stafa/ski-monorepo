// TEMPORARY: production check for Sentry (MY-31, MY-32), reverted right after
import { Button } from '@ski-blazek/ui/components/button'
import { useQuery } from '@tanstack/react-query'
import { createFileRoute } from '@tanstack/react-router'
import { useState } from 'react'
import { trpc } from '~/lib/trpc'

export const Route = createFileRoute('/_authenticated/sentry-test')({
	component: SentryTest,
})

function SentryTest() {
	const [crash, setCrash] = useState(false)
	const [callApi, setCallApi] = useState(false)
	const api = useQuery({ ...trpc.sentryTest.queryOptions(), enabled: callApi, retry: false })

	if (crash) throw new Error(`Sentry test error web ${Date.now()}`)

	return (
		<div className="flex flex-col items-start gap-4 p-6">
			<Button onClick={() => setCallApi(true)}>1. API error</Button>
			<p>{api.isError ? 'API failed (expected)' : api.isFetching ? '…' : ''}</p>
			<Button variant="destructive" onClick={() => setCrash(true)}>
				2. Web error
			</Button>
		</div>
	)
}
