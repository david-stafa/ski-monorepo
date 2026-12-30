import { Button } from '@ski-blazek/ui/components/button'
import {
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuItem,
	DropdownMenuSeparator,
	DropdownMenuTrigger,
} from '@ski-blazek/ui/components/dropdown-menu'
import {
	ArchiveIcon,
	CirclePlusIcon,
	EllipsisVerticalIcon,
	PencilIcon,
	Trash2Icon,
} from 'lucide-react'
import { useState } from 'react'
import type { EquipmentRow } from '../types'
import { type EquipmentDialog, EquipmentDialogs } from './EquipmentDialogs'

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
					{equipment.row.equipmentItem.retiredAt ? (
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

			<EquipmentDialogs
				equipment={equipment}
				openDialog={openDialog}
				setOpenDialog={setOpenDialog}
			/>
		</>
	)
}
