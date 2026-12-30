import { EquipmentItemType } from '@ski-blazek/db/browser'
import { RetireDialog } from '../../_shared/components/RetireDialog'
import { useRetireItem } from '../../_shared/queries/equipmentQueries'
import type { SnowboardListItem } from '../snowboard.types'
import { SnowboardDialogDescription } from './SnowboardDialogDescription'

type RetireSnowboardDialogProps = {
	open: boolean
	onOpenChange: (open: boolean) => void
	defaultValues: SnowboardListItem
}

export const RetireSnowboardDialog = ({
	open,
	onOpenChange,
	defaultValues,
}: RetireSnowboardDialogProps) => {
	const retireSnowboard = useRetireItem(EquipmentItemType.SNOWBOARD)

	return (
		<RetireDialog
			open={open}
			onOpenChange={onOpenChange}
			title="Archivovat tento snowboard?"
			description="Nepůjde ho rezervovat. Kdykoli ho můžete znovu aktivovat."
			confirmLabel="Archivovat snowboard"
			onRetire={() => retireSnowboard.mutate({ id: defaultValues.equipmentItemId })}
		>
			<SnowboardDialogDescription defaultValues={defaultValues} />
		</RetireDialog>
	)
}
