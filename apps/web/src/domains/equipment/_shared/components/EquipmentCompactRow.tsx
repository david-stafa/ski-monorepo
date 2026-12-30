import { isChecked } from '@ski-blazek/api/schemas'
import type { EquipmentItemType } from '@ski-blazek/db/browser'
import { Link } from '@tanstack/react-router'
import { format } from 'date-fns'
import type { ReactNode } from 'react'
import { CompactRow } from '~/components/ui/CompactRow'
import { IdentityTag } from './badges/IdentityTag'
import { StockCheckCheckbox } from './StockCheckCheckbox'

type EquipmentCompactRowProps = {
	equipmentItemId: string
	type: EquipmentItemType
	/** The length of skis and snowboards, the number of everything else. */
	identity: string
	brand: string
	model: string | null
	/** What the table has in columns of its own, e.g. size and colour. */
	facts?: string
	/** The `EquipmentPropertyTags`. */
	tags: ReactNode
	/** The row menu. */
	actions: ReactNode
	isInventory: boolean
	lastCheckedAt: Date | null
}

/** A piece of equipment in its list on a phone. */
export const EquipmentCompactRow = ({
	equipmentItemId,
	type,
	identity,
	brand,
	model,
	facts,
	tags,
	actions,
	isInventory,
	lastCheckedAt,
}: EquipmentCompactRowProps) => (
	<CompactRow
		className={isInventory && isChecked(lastCheckedAt) ? 'bg-success/10' : undefined}
		lead={
			isInventory && (
				<StockCheckCheckbox
					equipmentItemId={equipmentItemId}
					lastCheckedAt={lastCheckedAt}
					type={type}
					showDate={false}
				/>
			)
		}
		title={
			<Link
				to="/equipment/$equipmentId"
				params={{ equipmentId: equipmentItemId }}
				className="flex min-w-0 items-center gap-2"
			>
				<span className="shrink-0">
					<IdentityTag>{identity}</IdentityTag>
				</span>
				<span className="truncate font-semibold">
					{brand} {model}
				</span>
			</Link>
		}
		menu={actions}
	>
		<div className="flex flex-wrap items-center gap-x-2 gap-y-1 empty:hidden">
			{facts && <span className="text-muted-foreground">{facts}</span>}
			{tags}
		</div>
		{isInventory && lastCheckedAt && (
			<p className="text-xs text-muted-foreground">
				Zkontrolováno {format(lastCheckedAt, 'H:mm, d.M.yy')}
			</p>
		)}
	</CompactRow>
)
