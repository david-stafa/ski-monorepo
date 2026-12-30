import { EquipmentItemType } from '@ski-blazek/db/browser'
import { RetireDialog } from '../../_shared/components/RetireDialog'
import { useRetireItem } from '../../_shared/queries/equipmentQueries'
import type { HelmetListItem } from '../helmet.types'
import { HelmetDialogDescription } from './HelmetDialogDescription'

type RetireHelmetDialogProps = {
	open: boolean
	onOpenChange: (open: boolean) => void
	defaultValues: HelmetListItem
}

export const RetireHelmetDialog = ({
	open,
	onOpenChange,
	defaultValues,
}: RetireHelmetDialogProps) => {
	const retireHelmet = useRetireItem(EquipmentItemType.HELMET)

	return (
		<RetireDialog
			open={open}
			onOpenChange={onOpenChange}
			title="Archivovat tuto helmu?"
			description="Nepůjde ji rezervovat. Kdykoli ji můžete znovu aktivovat."
			confirmLabel="Archivovat helmu"
			onRetire={() => retireHelmet.mutate({ id: defaultValues.equipmentItemId })}
		>
			<HelmetDialogDescription defaultValues={defaultValues} />
		</RetireDialog>
	)
}
