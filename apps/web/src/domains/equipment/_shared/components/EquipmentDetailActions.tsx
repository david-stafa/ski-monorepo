import { Button } from '@ski-blazek/ui/components/button'
import {
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuItem,
	DropdownMenuSeparator,
	DropdownMenuTrigger,
} from '@ski-blazek/ui/components/dropdown-menu'
import { useIsMobile } from '@ski-blazek/ui/hooks/use-mobile'
import { useNavigate } from '@tanstack/react-router'
import type { inferOutput } from '@trpc/tanstack-react-query'
import {
	ArchiveIcon,
	CirclePlusIcon,
	EllipsisVerticalIcon,
	PencilIcon,
	Trash2Icon,
} from 'lucide-react'
import { useState } from 'react'
import type { trpc } from '~/lib/trpc'
import { EQUIPMENT_LISTS } from '../helpers/equipmentLists'
import type { EquipmentRow } from '../types'
import { type EquipmentDialog, EquipmentDialogs } from './EquipmentDialogs'

type EquipmentItem = inferOutput<
	typeof trpc.equipment.equipmentItem.findReservations
>['equipmentItem']

/** The dialogs take a list row: the detail row with its equipment item. */
const toEquipmentRow = (equipmentItem: EquipmentItem): EquipmentRow | null => {
	const { ski, skiBoot, snowboard, snowboardBoot, helmet } = equipmentItem

	if (ski) return { type: 'SKI', row: { ...ski, equipmentItem } }
	if (skiBoot) return { type: 'SKI_BOOT', row: { ...skiBoot, equipmentItem } }
	if (snowboard) return { type: 'SNOWBOARD', row: { ...snowboard, equipmentItem } }
	if (snowboardBoot) return { type: 'SNOWBOARD_BOOT', row: { ...snowboardBoot, equipmentItem } }
	if (helmet) return { type: 'HELMET', row: { ...helmet, equipmentItem } }
	return null
}

/**
 * The equipment detail's actions: "Upravit" up front, the rest in the "⋯"
 * menu, the same ones and the same dialogs as the row menu in the list.
 */
export const EquipmentDetailActions = ({ equipmentItem }: { equipmentItem: EquipmentItem }) => {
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
					{equipmentItem.retiredAt ? (
						<DropdownMenuItem onClick={() => setOpenDialog('activate')}>
							<CirclePlusIcon />
							Aktivovat
						</DropdownMenuItem>
					) : (
						<DropdownMenuItem onClick={() => setOpenDialog('retire')}>
							<ArchiveIcon />
							Archivovat
						</DropdownMenuItem>
					)}
					<DropdownMenuSeparator />
					<DropdownMenuItem variant="destructive" onClick={() => setOpenDialog('delete')}>
						<Trash2Icon />
						Smazat
					</DropdownMenuItem>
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
