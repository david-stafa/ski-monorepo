import { EquipmentItemType } from '@ski-blazek/db/browser'
import { RetireDialog } from '../../_shared/components/RetireDialog'
import { useRetireItem } from '../../_shared/queries/equipmentQueries'
import type { SkiBootListItem } from '../skiBoot.types'
import { SkiBootDialogDescription } from './SkiBootDialogDescription'

type RetireSkiBootDialogProps = {
	open: boolean
	onOpenChange: (open: boolean) => void
	defaultValues: SkiBootListItem
}

export const RetireSkiBootDialog = ({
	open,
	onOpenChange,
	defaultValues,
}: RetireSkiBootDialogProps) => {
	const retireSkiBoot = useRetireItem(EquipmentItemType.SKI_BOOT)

	return (
		<RetireDialog
			open={open}
			onOpenChange={onOpenChange}
			title="Archivovat tyto lyžařské boty?"
			description="Nepůjde je rezervovat. Kdykoli je můžete znovu aktivovat."
			confirmLabel="Archivovat boty"
			onRetire={() => retireSkiBoot.mutate({ id: defaultValues.equipmentItemId })}
		>
			<SkiBootDialogDescription defaultValues={defaultValues} />
		</RetireDialog>
	)
}
