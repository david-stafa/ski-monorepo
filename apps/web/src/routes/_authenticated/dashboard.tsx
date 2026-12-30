import { createFileRoute } from '@tanstack/react-router'
import { PageHeader } from '~/components/ui/PageHeader'
import { FittingWeekCard } from '~/domains/fitting/components/FittingWeekCard'

export const Route = createFileRoute('/_authenticated/dashboard')({
	component: Dashboard,
})

function Dashboard() {
	return (
		<div className="flex flex-col gap-4">
			<PageHeader title="Týdenní přehled" />
			<FittingWeekCard />
		</div>
	)
}
