import { PlusCircleIcon } from 'lucide-react'
import { ButtonLink } from '~/components/ui/button-link'
import type { Fitting } from '../fitting.types'
import { isFittingOver } from '../fittingDay'

/** Opens the reservation form with the customer already filled in. */
export const CreateFromFittingButton = ({ fitting }: { fitting: Fitting }) => (
	<ButtonLink
		size="sm"
		to="/reservation/create"
		search={{
			phoneNumber: fitting.phone,
			name: `${fitting.firstName} ${fitting.lastName}`,
			seasonal: fitting.isSeasonal,
		}}
		variant={isFittingOver(fitting) ? 'outline' : 'default'}
		// 36px on a phone, and the invisible `after` reacts to taps on 44px
		className="max-md:relative max-md:h-9 max-md:after:absolute max-md:after:-inset-1"
	>
		<PlusCircleIcon />
		Vytvořit rezervaci
	</ButtonLink>
)
