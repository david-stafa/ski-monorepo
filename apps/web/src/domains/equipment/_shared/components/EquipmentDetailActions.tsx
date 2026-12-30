import { Button } from '@ski-blazek/ui/components/button'
import {
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuTrigger,
} from '@ski-blazek/ui/components/dropdown-menu'
import { useIsMobile } from '@ski-blazek/ui/hooks/use-mobile'
import { useNavigate } from '@tanstack/react-router'
import { EllipsisVerticalIcon, PencilIcon } from 'lucide-react'
import { useState } from 'react'
import { EQUIPMENT_LISTS } from '../helpers/equipmentLists'
import { toEquipmentRow } from '../helpers/toEquipmentRow'
import type { AvailableItem } from '../types'
import { type EquipmentDialog, EquipmentDialogs } from './EquipmentDialogs'
import { EquipmentMenuItems } from './EquipmentMenuItems'

/**
 * The equipment detail's actions: "Upravit" up front, the rest in the "⋯"
 * menu, the same ones and the same dialogs as the row menu in the list.
 */
export const EquipmentDetailActions = ({ equipmentItem }: { equipmentItem: AvailableItem }) => {
	const [openDialog, setOpenDialog] = useState<EquipmentDialog | null>(null)
	const isMobile = useIsMobile()
	const navigate = useNavigate()

	const equipment = toEquipmentRow(equipmentItem)

	return (
		<div className="flex shrink-0 gap-2">
			<Button
				size={isMobile ? 'icon' : 'default'}
				variant="outline"
				aria-label="Upravit"
				onClick={() => setOpenDialog('edit')}
			>
				<PencilIcon data-icon={isMobile ? undefined : 'inline-start'} />
				{!isMobile && 'Upravit'}
			</Button>

			<DropdownMenu>
				<DropdownMenuTrigger
					render={<Button variant="outline" size="icon" aria-label="Další akce" />}
				>
					<EllipsisVerticalIcon />
				</DropdownMenuTrigger>
				<DropdownMenuContent align="end" className="w-auto">
					<EquipmentMenuItems
						isArchived={Boolean(equipmentItem.retiredAt)}
						onSelect={setOpenDialog}
					/>
				</DropdownMenuContent>
			</DropdownMenu>

			{equipment && (
				<EquipmentDialogs
					equipment={equipment}
					openDialog={openDialog}
					setOpenDialog={setOpenDialog}
					// The item is gone, so its detail page would only show "not found"
					onDeleted={() => navigate({ to: EQUIPMENT_LISTS[equipmentItem.type].to })}
				/>
			)}
		</div>
	)
}
