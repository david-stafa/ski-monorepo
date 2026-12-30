import { SnowboardBadges } from '../../_shared/components/badges/EquipmentBadges'
import { EquipmentDialogItem } from '../../_shared/components/EquipmentDialogItem'
import type { SnowboardListItem } from '../snowboard.types'

type SnowboardDialogDescriptionProps = {
	defaultValues: SnowboardListItem
}

export const SnowboardDialogDescription = ({ defaultValues }: SnowboardDialogDescriptionProps) => (
	<EquipmentDialogItem
		type="SNOWBOARD"
		identity={`${defaultValues.length} cm`}
		brand={defaultValues.brand}
		model={defaultValues.model}
	>
		<SnowboardBadges snowboard={defaultValues} />
	</EquipmentDialogItem>
)
