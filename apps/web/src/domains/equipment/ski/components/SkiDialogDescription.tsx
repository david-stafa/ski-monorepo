import { SkiBadges } from '../../_shared/components/badges/EquipmentBadges'
import { EquipmentDialogItem } from '../../_shared/components/EquipmentDialogItem'
import type { SkiListItem } from '../ski.types'

type SkiDialogDescriptionProps = {
	defaultValues: SkiListItem
}

export const SkiDialogDescription = ({ defaultValues }: SkiDialogDescriptionProps) => (
	<EquipmentDialogItem
		type="SKI"
		identity={`${defaultValues.length} cm`}
		brand={defaultValues.brand}
		model={defaultValues.model}
	>
		<SkiBadges ski={defaultValues} />
	</EquipmentDialogItem>
)
