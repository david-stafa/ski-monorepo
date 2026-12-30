import { STATUS_STEPS } from '@ski-blazek/api/schemas'
import type { ReservationStatus } from '@ski-blazek/db/browser'
import { cn } from '@ski-blazek/ui/lib/utils'
import { CheckIcon } from 'lucide-react'
import { RESERVATION_STATUS_META } from '../helpers/reservationStatus'
import { type StepUnit, statusRank } from '../helpers/stepUnits'

type ReservationStepperProps = {
	/** Everything on the reservation that has a status of its own. */
	units: StepUnit[]
	/** The reservation's rolled-up status. */
	current: ReservationStatus
}

/**
 * Where the whole family is, at a glance: each step with how many of its
 * items (and accessories-only people) have reached it. Display only — a click
 * on "Vráceno" would be a frightening multi-step jump.
 */
export const ReservationStepper = ({ units, current }: ReservationStepperProps) => {
	const steps = STATUS_STEPS.map((step, index) => {
		const reached = units.filter((unit) => statusRank(unit.status) >= index).length
		return { step, reached, complete: units.length > 0 && reached === units.length }
	})
	// the step being worked on, or the last one once everything is back
	const activeStep = steps.find(({ complete }) => !complete) ?? steps[steps.length - 1]

	return (
		<div className="flex flex-col gap-2">
			<ol className="flex items-start">
				{steps.map(({ step, reached, complete }, index) => {
					const isCurrent = step === current
					return (
						<li key={step} className="flex flex-1 items-start last:flex-none">
							<div className="relative flex flex-col items-center gap-1 text-center">
								<span
									className={cn(
										'flex size-9 items-center justify-center rounded-full border-2 text-sm font-medium',
										complete && 'border-primary bg-primary text-primary-foreground',
										!complete && isCurrent && 'border-primary text-primary',
										!complete && !isCurrent && 'text-muted-foreground'
									)}
								>
									{complete ? <CheckIcon className="size-4" /> : index + 1}
								</span>
								{/* four labels side by side don't fit a phone, the line below stands in for them */}
								<span
									className={cn(
										'text-sm max-md:sr-only',
										isCurrent ? 'font-medium' : 'text-muted-foreground'
									)}
								>
									{RESERVATION_STATUS_META[step].label}
								</span>
								<span className="text-xs text-muted-foreground tabular-nums max-md:sr-only">
									{reached}/{units.length}
								</span>
							</div>
							{index < steps.length - 1 && (
								<span
									className={cn(
										'mx-2 mt-[18px] h-0.5 flex-1',
										complete ? 'bg-primary' : 'bg-border'
									)}
								/>
							)}
						</li>
					)
				})}
			</ol>
			{activeStep && units.length > 0 && (
				<p className="text-sm text-muted-foreground tabular-nums md:hidden" aria-hidden="true">
					{RESERVATION_STATUS_META[activeStep.step].label} {activeStep.reached} z {units.length}
				</p>
			)}
		</div>
	)
}
