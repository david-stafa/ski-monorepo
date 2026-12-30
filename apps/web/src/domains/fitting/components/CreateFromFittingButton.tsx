import { PlusCircleIcon } from 'lucide-react'
import { ButtonLink } from '~/components/ui/button-link'
import type { Fitting } from '../fitting.types'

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
		variant="outline"
		className="max-md:tap-target max-md:h-9"
	>
		<PlusCircleIcon />
		Vytvořit rezervaci
	</ButtonLink>
)
