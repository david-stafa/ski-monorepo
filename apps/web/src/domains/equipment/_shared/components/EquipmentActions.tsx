import { Button } from '@ski-blazek/ui/components/button'
import {
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuItem,
	DropdownMenuTrigger,
} from '@ski-blazek/ui/components/dropdown-menu'
import { EllipsisVerticalIcon, PencilIcon } from 'lucide-react'
import { useState } from 'react'
import type { EquipmentRow } from '../types'
import { type EquipmentDialog, EquipmentDialogs } from './EquipmentDialogs'
import { EquipmentMenuItems } from './EquipmentMenuItems'

/** The "⋯" menu of one row in an equipment list. */
export const EquipmentActions = ({ equipment }: { equipment: EquipmentRow }) => {
	const [openDialog, setOpenDialog] = useState<EquipmentDialog | null>(null)

	return (
		<>
			<DropdownMenu>
				<DropdownMenuTrigger
					render={<Button variant="ghost" size="icon-sm" aria-label="Další akce" />}
				>
					<EllipsisVerticalIcon />
				</DropdownMenuTrigger>
				<DropdownMenuContent>
					<DropdownMenuItem onClick={() => setOpenDialog('edit')}>
						<PencilIcon />
						Upravit
					</DropdownMenuItem>
					<EquipmentMenuItems
						isArchived={Boolean(equipment.row.equipmentItem.retiredAt)}
						onSelect={setOpenDialog}
					/>
				</DropdownMenuContent>
			</DropdownMenu>

			<EquipmentDialogs
				equipment={equipment}
				openDialog={openDialog}
				setOpenDialog={setOpenDialog}
			/>
		</>
	)
}
