import { HelmetBadges } from '../../_shared/components/badges/EquipmentBadges'
import { EquipmentDialogItem } from '../../_shared/components/EquipmentDialogItem'
import { formatArticleNumber } from '../../_shared/helpers/formatArticleNumber'
import type { HelmetListItem } from '../helmet.types'

type HelmetDialogDescriptionProps = {
	defaultValues: HelmetListItem
}

export const HelmetDialogDescription = ({ defaultValues }: HelmetDialogDescriptionProps) => (
	<EquipmentDialogItem
		type="HELMET"
		identity={formatArticleNumber(defaultValues.equipmentItem)}
		brand={defaultValues.brand}
		model={defaultValues.model}
	>
		<HelmetBadges helmet={defaultValues} />
	</EquipmentDialogItem>
)
