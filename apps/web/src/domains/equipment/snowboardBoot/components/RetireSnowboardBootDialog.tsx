import { EquipmentItemType } from '@ski-blazek/db/browser'
import { RetireDialog } from '../../_shared/components/RetireDialog'
import { useRetireItem } from '../../_shared/queries/equipmentQueries'
import type { SnowboardBootListItem } from '../snowboardBoot.types'
import { SnowboardBootDialogDescription } from './SnowboardBootDialogDescription'

type RetireSnowboardBootDialogProps = {
	open: boolean
	onOpenChange: (open: boolean) => void
	defaultValues: SnowboardBootListItem
}

export const RetireSnowboardBootDialog = ({
	open,
	onOpenChange,
	defaultValues,
}: RetireSnowboardBootDialogProps) => {
	const retireSnowboardBoot = useRetireItem(EquipmentItemType.SNOWBOARD_BOOT)

	return (
		<RetireDialog
			open={open}
			onOpenChange={onOpenChange}
			title="Archivovat tyto snowboardové boty?"
			description="Nepůjde je rezervovat. Kdykoli je můžete znovu aktivovat."
			confirmLabel="Archivovat boty"
			onRetire={() => retireSnowboardBoot.mutate({ id: defaultValues.equipmentItemId })}
		>
			<SnowboardBootDialogDescription defaultValues={defaultValues} />
		</RetireDialog>
	)
}
