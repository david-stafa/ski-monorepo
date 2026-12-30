import { EquipmentItemType } from '@ski-blazek/db/browser'
import { RetireDialog } from '../../_shared/components/RetireDialog'
import { useRetireItem } from '../../_shared/queries/equipmentQueries'
import type { SkiListItem } from '../ski.types'
import { SkiDialogDescription } from './SkiDialogDescription'

type RetireSkiDialogProps = {
	open: boolean
	onOpenChange: (open: boolean) => void
	defaultValues: SkiListItem
}

export const RetireSkiDialog = ({ open, onOpenChange, defaultValues }: RetireSkiDialogProps) => {
	const retireSki = useRetireItem(EquipmentItemType.SKI)

	return (
		<RetireDialog
			open={open}
			onOpenChange={onOpenChange}
			title="Archivovat tyto lyže?"
			description="Nepůjde je rezervovat. Kdykoli je můžete znovu aktivovat."
			confirmLabel="Archivovat lyže"
			onRetire={() => retireSki.mutate({ id: defaultValues.equipmentItemId })}
		>
			<SkiDialogDescription defaultValues={defaultValues} />
		</RetireDialog>
	)
}
