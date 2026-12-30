import { createFileRoute } from '@tanstack/react-router'
import { CounterPage } from '~/domains/reservation/components/CounterPage'
import { toListInput } from '~/domains/reservation/counterSearch'
import { SHEET_STEPS } from '~/domains/reservation/helpers/sheetSteps'
import { prepSearchSchema } from '~/domains/reservation/prepSearch'
import { useFilters } from '~/hooks/useFilter'

export const Route = createFileRoute('/_authenticated/reservation/prep')({
	validateSearch: prepSearchSchema,
	loaderDeps: ({ search }) => toListInput(search),
	loader: async ({ context, deps }) =>
		context.queryClient.ensureQueryData(context.trpc.reservation.list.queryOptions(deps)),
	component: RouteComponent,
})

function RouteComponent() {
	const { filters, setFilters } = useFilters(Route.id)

	return (
		<CounterPage
			title="Příprava"
			emptyText="V tomto období nikdo nevyzvedává vybavení."
			step={SHEET_STEPS.prep}
			filters={filters}
			setFilters={setFilters}
		/>
	)
}
