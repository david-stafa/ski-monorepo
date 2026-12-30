import { SkiBootBadges } from '../../_shared/components/badges/EquipmentBadges'
import { EquipmentDialogItem } from '../../_shared/components/EquipmentDialogItem'
import { formatArticleNumber } from '../../_shared/helpers/formatArticleNumber'
import type { SkiBootListItem } from '../skiBoot.types'

type SkiBootDialogDescriptionProps = {
	defaultValues: SkiBootListItem
}

export const SkiBootDialogDescription = ({ defaultValues }: SkiBootDialogDescriptionProps) => (
	<EquipmentDialogItem
		type="SKI_BOOT"
		identity={formatArticleNumber(defaultValues.equipmentItem)}
		brand={defaultValues.brand}
		model={defaultValues.model}
	>
		<SkiBootBadges boot={defaultValues} />
	</EquipmentDialogItem>
)
