import { EquipmentItemType } from '@ski-blazek/db/browser'
import { ActivateDialog } from '../../_shared/components/ActivateDialog'
import { useUnretireItem } from '../../_shared/queries/equipmentQueries'
import type { SkiBootListItem } from '../skiBoot.types'
import { SkiBootDialogDescription } from './SkiBootDialogDescription'

type ActivateSkiBootDialogProps = {
	open: boolean
	onOpenChange: (open: boolean) => void
	defaultValues: SkiBootListItem
}

export const ActivateSkiBootDialog = ({
	open,
	onOpenChange,
	defaultValues,
}: ActivateSkiBootDialogProps) => {
	const activateSkiBoot = useUnretireItem(EquipmentItemType.SKI_BOOT)

	return (
		<ActivateDialog
			open={open}
			onOpenChange={onOpenChange}
			title="Aktivovat tyto lyžařské boty?"
			description="Znovu je půjde rezervovat."
			confirmLabel="Aktivovat boty"
			onActivate={() => activateSkiBoot.mutate({ id: defaultValues.equipmentItemId })}
		>
			<SkiBootDialogDescription defaultValues={defaultValues} />
		</ActivateDialog>
	)
}
