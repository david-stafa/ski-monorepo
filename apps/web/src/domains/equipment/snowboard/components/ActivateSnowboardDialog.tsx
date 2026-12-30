import { EquipmentItemType } from '@ski-blazek/db/browser'
import { ActivateDialog } from '../../_shared/components/ActivateDialog'
import { useUnretireItem } from '../../_shared/queries/equipmentQueries'
import type { SnowboardListItem } from '../snowboard.types'
import { SnowboardDialogDescription } from './SnowboardDialogDescription'

type ActivateSnowboardDialogProps = {
	open: boolean
	onOpenChange: (open: boolean) => void
	defaultValues: SnowboardListItem
}

export const ActivateSnowboardDialog = ({
	open,
	onOpenChange,
	defaultValues,
}: ActivateSnowboardDialogProps) => {
	const activateSnowboard = useUnretireItem(EquipmentItemType.SNOWBOARD)

	return (
		<ActivateDialog
			open={open}
			onOpenChange={onOpenChange}
			title="Aktivovat tento snowboard?"
			description="Znovu ho půjde rezervovat."
			confirmLabel="Aktivovat snowboard"
			onActivate={() => activateSnowboard.mutate({ id: defaultValues.equipmentItemId })}
		>
			<SnowboardDialogDescription defaultValues={defaultValues} />
		</ActivateDialog>
	)
}
