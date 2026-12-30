import { Panel } from '~/components/ui/Panel'
import { equipmentIdentity } from '../helpers/equipmentIdentity'
import { EQUIPMENT_TYPE_LABELS } from '../helpers/equipmentLabels'
import type { EquipmentRow } from '../types'
import { EquipmentPropertyTags } from './badges/EquipmentPropertyTags'
import { EquipmentSizeTags } from './badges/EquipmentSizeTags'
import { IdentityTag } from './badges/IdentityTag'

/** The piece a dialog asks about, laid out like the rows it was picked from. */
export const EquipmentDialogItem = ({ equipment }: { equipment: EquipmentRow }) => (
	<Panel className="flex flex-col gap-2 bg-transparent px-3.5 py-3">
		<div className="flex flex-wrap items-center gap-2">
			<IdentityTag>{equipmentIdentity(equipment)}</IdentityTag>
			<span className="font-medium">{equipment.row.brand}</span>
			{equipment.row.model && <span className="text-muted-foreground">{equipment.row.model}</span>}
		</div>
		<div className="flex flex-wrap items-center gap-x-2 gap-y-1">
			<span className="text-muted-foreground">{EQUIPMENT_TYPE_LABELS[equipment.type]}</span>
			<EquipmentSizeTags equipment={equipment} />
			<EquipmentPropertyTags equipment={equipment} />
		</div>
	</Panel>
)
