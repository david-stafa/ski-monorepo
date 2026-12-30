import { EquipmentItemType } from '@ski-blazek/db/browser'
import { ActivateDialog } from '../../_shared/components/ActivateDialog'
import { useUnretireItem } from '../../_shared/queries/equipmentQueries'
import type { HelmetListItem } from '../helmet.types'
import { HelmetDialogDescription } from './HelmetDialogDescription'

type ActivateHelmetDialogProps = {
	open: boolean
	onOpenChange: (open: boolean) => void
	defaultValues: HelmetListItem
}

export const ActivateHelmetDialog = ({
	open,
	onOpenChange,
	defaultValues,
}: ActivateHelmetDialogProps) => {
	const activateHelmet = useUnretireItem(EquipmentItemType.HELMET)

	return (
		<ActivateDialog
			open={open}
			onOpenChange={onOpenChange}
			title="Aktivovat tuto helmu?"
			description="Znovu ji půjde rezervovat."
			confirmLabel="Aktivovat helmu"
			onActivate={() => activateHelmet.mutate({ id: defaultValues.equipmentItemId })}
		>
			<HelmetDialogDescription defaultValues={defaultValues} />
		</ActivateDialog>
	)
}
