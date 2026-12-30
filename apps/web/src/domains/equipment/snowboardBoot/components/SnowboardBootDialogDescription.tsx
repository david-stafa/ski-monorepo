import { SnowboardBootBadges } from '../../_shared/components/badges/EquipmentBadges'
import { EquipmentDialogItem } from '../../_shared/components/EquipmentDialogItem'
import { formatArticleNumber } from '../../_shared/helpers/formatArticleNumber'
import type { SnowboardBootListItem } from '../snowboardBoot.types'

type SnowboardBootDialogDescriptionProps = {
	defaultValues: SnowboardBootListItem
}

export const SnowboardBootDialogDescription = ({
	defaultValues,
}: SnowboardBootDialogDescriptionProps) => (
	<EquipmentDialogItem
		type="SNOWBOARD_BOOT"
		identity={formatArticleNumber(defaultValues.equipmentItem)}
		brand={defaultValues.brand}
		model={defaultValues.model}
	>
		<SnowboardBootBadges boot={defaultValues} />
	</EquipmentDialogItem>
)
