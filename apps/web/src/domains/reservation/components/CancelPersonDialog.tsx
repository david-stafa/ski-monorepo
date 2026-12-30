import { BanIcon } from 'lucide-react'
import { ConfirmDialog } from '~/components/ui/ConfirmDialog'
import { useCancelPerson } from '../reservationQueries'

type CancelPersonDialogProps = {
	open: boolean
	onOpenChange: (open: boolean) => void
	person: { id: string; name: string }
}

export const CancelPersonDialog = ({ open, onOpenChange, person }: CancelPersonDialogProps) => {
	const cancelPerson = useCancelPerson()

	return (
		<ConfirmDialog
			open={open}
			onOpenChange={onOpenChange}
			title={`Zrušit osobu ${person.name}?`}
			description="Její vybavení se uvolní pro ostatní. Další osoby na rezervaci zůstanou. Nejde to vzít zpět."
			confirmLabel="Zrušit osobu"
			confirmIcon={<BanIcon />}
			destructive
			onConfirm={() => cancelPerson.mutate({ id: person.id })}
		/>
	)
}
