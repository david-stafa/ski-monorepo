import { TrashIcon } from 'lucide-react'
import { ConfirmDialog } from '~/components/ui/ConfirmDialog'

type RemovePersonDialogProps = {
	open: boolean
	onOpenChange: (open: boolean) => void
	name: string
	// a saved person is cancelled on submit; a new one was never stored
	isSaved: boolean
	onRemove: () => void
}

export const RemovePersonDialog = ({
	open,
	onOpenChange,
	name,
	isSaved,
	onRemove,
}: RemovePersonDialogProps) => (
	<ConfirmDialog
		open={open}
		onOpenChange={onOpenChange}
		title={`Odebrat osobu ${name}?`}
		description={
			isSaved
				? 'Po uložení rezervace se osoba zruší a její vybavení se uvolní pro ostatní. Do té doby ji můžete vrátit zpět.'
				: 'Vyplněné údaje této osoby z formuláře zmizí.'
		}
		confirmLabel="Odebrat osobu"
		confirmIcon={<TrashIcon />}
		destructive
		onConfirm={onRemove}
	/>
)
