import { isChecked } from '@ski-blazek/api/schemas'
import { TableCell, TableRow } from '@ski-blazek/ui/components/table'
import { cn } from '@ski-blazek/ui/lib/utils'
import { useNavigate } from '@tanstack/react-router'
import type { ReactNode } from 'react'
import { equipmentIdentity } from '../helpers/equipmentIdentity'
import type { EquipmentRow } from '../types'
import { EquipmentPropertyTags } from './badges/EquipmentPropertyTags'
import { IdentityTag } from './badges/IdentityTag'
import { EquipmentActions } from './EquipmentActions'
import { EquipmentLink } from './EquipmentLink'
import { StockCheckCheckbox } from './StockCheckCheckbox'

type EquipmentTableRowProps = {
	equipment: EquipmentRow
	isInventory: boolean
	/** The cells only this type has, between the model and the properties. */
	children?: ReactNode
}

/** A piece of equipment in the table of its list. */
export const EquipmentTableRow = ({ equipment, isInventory, children }: EquipmentTableRowProps) => {
	const navigate = useNavigate()
	const { type, row } = equipment
	const { lastCheckedAt } = row.equipmentItem

	return (
		<TableRow
			onClick={() =>
				navigate({
					to: '/equipment/$equipmentId',
					params: { equipmentId: row.equipmentItemId },
				})
			}
			className={cn(
				'cursor-pointer',
				isInventory && isChecked(lastCheckedAt) && 'bg-success/10 hover:bg-success/15'
			)}
		>
			{isInventory && (
				// its own control, not a click on the row
				<TableCell onClick={(event) => event.stopPropagation()}>
					<StockCheckCheckbox
						equipmentItemId={row.equipmentItemId}
						lastCheckedAt={lastCheckedAt}
						type={type}
					/>
				</TableCell>
			)}
			<TableCell
				className="flex items-center gap-2"
				// its menu and dialogs, not a click on the row
				onClick={(event) => event.stopPropagation()}
			>
				<EquipmentActions equipment={equipment} />
			</TableCell>
			<TableCell>
				<EquipmentLink equipmentItemId={row.equipmentItemId}>
					<IdentityTag>{equipmentIdentity(equipment)}</IdentityTag>
				</EquipmentLink>
			</TableCell>
			<TableCell>{row.brand}</TableCell>
			<TableCell>{row.model ? row.model : '—'}</TableCell>
			{children}
			<TableCell>
				<EquipmentPropertyTags equipment={equipment} fallback="—" />
			</TableCell>
		</TableRow>
	)
}
