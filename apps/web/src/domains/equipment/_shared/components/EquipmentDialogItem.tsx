import { Panel } from '~/components/ui/Panel'
import { EQUIPMENT_TYPE_LABELS } from '../helpers/equipmentLabels'
import { formatArticleNumber } from '../helpers/formatArticleNumber'
import type { EquipmentRow } from '../types'
import {
	HelmetBadges,
	SkiBadges,
	SkiBootBadges,
	SnowboardBadges,
	SnowboardBootBadges,
} from './badges/EquipmentBadges'
import { IdentityTag } from './badges/IdentityTag'

/** The piece a dialog asks about, laid out like the rows it was picked from. */
export const EquipmentDialogItem = ({ equipment }: { equipment: EquipmentRow }) => {
	const { type, row } = equipment

	return (
		<Panel className="flex flex-col gap-2 bg-transparent px-3.5 py-3">
			<div className="flex flex-wrap items-center gap-2">
				<IdentityTag>
					{type === 'SKI' || type === 'SNOWBOARD'
						? `${row.length} cm`
						: formatArticleNumber(row.equipmentItem)}
				</IdentityTag>
				<span className="font-medium">{row.brand}</span>
				{row.model && <span className="text-muted-foreground">{row.model}</span>}
			</div>
			<div className="flex flex-wrap items-center gap-2">
				<span className="text-muted-foreground">{EQUIPMENT_TYPE_LABELS[type]}</span>
				{type === 'SKI' && <SkiBadges ski={row} />}
				{type === 'SKI_BOOT' && <SkiBootBadges boot={row} />}
				{type === 'SNOWBOARD' && <SnowboardBadges snowboard={row} />}
				{type === 'SNOWBOARD_BOOT' && <SnowboardBootBadges boot={row} />}
				{type === 'HELMET' && <HelmetBadges helmet={row} />}
			</div>
		</Panel>
	)
}
