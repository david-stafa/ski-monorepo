import { isChecked } from '@ski-blazek/api/schemas'
import { Link } from '@tanstack/react-router'
import { format } from 'date-fns'
import { CompactRow } from '~/components/ui/CompactRow'
import { equipmentIdentity } from '../helpers/equipmentIdentity'
import type { EquipmentRow } from '../types'
import { EquipmentPropertyTags } from './badges/EquipmentPropertyTags'
import { IdentityTag } from './badges/IdentityTag'
import { EquipmentActions } from './EquipmentActions'
import { StockCheckCheckbox } from './StockCheckCheckbox'

type EquipmentCompactRowProps = {
	equipment: EquipmentRow
	/** What the table has in columns of its own, e.g. size and colour. */
	facts?: string
	isInventory: boolean
}

/** A piece of equipment in its list on a phone. */
export const EquipmentCompactRow = ({
	equipment,
	facts,
	isInventory,
}: EquipmentCompactRowProps) => {
	const { type, row } = equipment
	const { lastCheckedAt } = row.equipmentItem

	return (
		<CompactRow
			className={isInventory && isChecked(lastCheckedAt) ? 'bg-success/10' : undefined}
			lead={
				isInventory && (
					<StockCheckCheckbox
						equipmentItemId={row.equipmentItemId}
						lastCheckedAt={lastCheckedAt}
						type={type}
						showDate={false}
					/>
				)
			}
			title={
				<Link
					to="/equipment/$equipmentId"
					params={{ equipmentId: row.equipmentItemId }}
					className="flex min-w-0 items-center gap-2"
				>
					<span className="shrink-0">
						<IdentityTag>{equipmentIdentity(equipment)}</IdentityTag>
					</span>
					<span className="truncate font-semibold">
						{row.brand} {row.model}
					</span>
				</Link>
			}
			menu={<EquipmentActions equipment={equipment} />}
		>
			<div className="flex flex-wrap items-center gap-x-2 gap-y-1 empty:hidden">
				{facts && <span className="text-muted-foreground">{facts}</span>}
				<EquipmentPropertyTags equipment={equipment} />
			</div>
			{isInventory && lastCheckedAt && (
				<p className="text-xs text-muted-foreground">
					Zkontrolováno {format(lastCheckedAt, 'H:mm, d.M.yy')}
				</p>
			)}
		</CompactRow>
	)
}
