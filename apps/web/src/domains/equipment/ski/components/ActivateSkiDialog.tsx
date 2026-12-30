import { EquipmentItemType } from '@ski-blazek/db/browser'
import { ActivateDialog } from '../../_shared/components/ActivateDialog'
import { useUnretireItem } from '../../_shared/queries/equipmentQueries'
import type { SkiListItem } from '../ski.types'
import { SkiDialogDescription } from './SkiDialogDescription'

type ActivateSkiDialogProps = {
	open: boolean
	onOpenChange: (open: boolean) => void
	defaultValues: SkiListItem
}

export const ActivateSkiDialog = ({
	open,
	onOpenChange,
	defaultValues,
}: ActivateSkiDialogProps) => {
	const ActivateSki = useUnretireItem(EquipmentItemType.SKI)

	return (
		<ActivateDialog
			open={open}
			onOpenChange={onOpenChange}
			title="Aktivovat tyto lyže?"
			description="Znovu je půjde rezervovat."
			confirmLabel="Aktivovat lyže"
			onActivate={() => ActivateSki.mutate({ id: defaultValues.equipmentItemId })}
		>
			<SkiDialogDescription defaultValues={defaultValues} />
		</ActivateDialog>
	)
}
