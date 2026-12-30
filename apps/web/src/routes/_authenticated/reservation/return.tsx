import { createFileRoute } from '@tanstack/react-router'
import { CounterPage } from '~/domains/reservation/components/CounterPage'
import { toListInput } from '~/domains/reservation/counterSearch'
import { SHEET_STEPS } from '~/domains/reservation/helpers/sheetSteps'
import { returnSearchSchema } from '~/domains/reservation/returnSearch'
import { useFilters } from '~/hooks/useFilter'

export const Route = createFileRoute('/_authenticated/reservation/return')({
	validateSearch: returnSearchSchema,
	loaderDeps: ({ search }) => toListInput(search),
	loader: async ({ context, deps }) =>
		context.queryClient.ensureQueryData(context.trpc.reservation.list.queryOptions(deps)),
	component: RouteComponent,
})

function RouteComponent() {
	const { filters, setFilters } = useFilters(Route.id)

	return (
		<CounterPage
			title="Vrácení"
			emptyText="V tomto období nikdo nevrací vybavení."
			step={SHEET_STEPS.return}
			filters={filters}
			setFilters={setFilters}
		/>
	)
}
