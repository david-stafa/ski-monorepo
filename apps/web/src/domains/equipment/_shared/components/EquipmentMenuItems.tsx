import { DropdownMenuItem, DropdownMenuSeparator } from '@ski-blazek/ui/components/dropdown-menu'
import { ArchiveIcon, CirclePlusIcon, Trash2Icon } from 'lucide-react'
import type { EquipmentDialog } from './EquipmentDialogs'

type EquipmentMenuItemsProps = {
	isArchived: boolean
	onSelect: (dialog: EquipmentDialog) => void
}

/** What the "⋯" menu of a piece offers in its list and on its own page. */
export const EquipmentMenuItems = ({ isArchived, onSelect }: EquipmentMenuItemsProps) => (
	<>
		{isArchived ? (
			<DropdownMenuItem onClick={() => onSelect('activate')}>
				<CirclePlusIcon />
				Aktivovat
			</DropdownMenuItem>
		) : (
			<DropdownMenuItem onClick={() => onSelect('retire')}>
				<ArchiveIcon />
				Archivovat
			</DropdownMenuItem>
		)}
		<DropdownMenuSeparator />
		<DropdownMenuItem variant="destructive" onClick={() => onSelect('delete')}>
			<Trash2Icon />
			Smazat
		</DropdownMenuItem>
	</>
)
