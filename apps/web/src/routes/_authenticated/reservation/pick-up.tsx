import { createFileRoute } from '@tanstack/react-router'
import { CounterPage } from '~/domains/reservation/components/CounterPage'
import { toListInput } from '~/domains/reservation/counterSearch'
import { SHEET_STEPS } from '~/domains/reservation/helpers/sheetSteps'
import { pickUpSearchSchema } from '~/domains/reservation/pickUpSearch'
import { useFilters } from '~/hooks/useFilter'

export const Route = createFileRoute('/_authenticated/reservation/pick-up')({
	validateSearch: pickUpSearchSchema,
	loaderDeps: ({ search }) => toListInput(search),
	loader: async ({ context, deps }) =>
		context.queryClient.ensureQueryData(context.trpc.reservation.list.queryOptions(deps)),
	component: RouteComponent,
})

function RouteComponent() {
	const { filters, setFilters } = useFilters(Route.id)

	return (
		<CounterPage
			title="Výdej"
			emptyText="V tomto období nikdo nevyzvedává vybavení."
			step={SHEET_STEPS.pickUp}
			filters={filters}
			setFilters={setFilters}
		/>
	)
}
