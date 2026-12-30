import { Button } from '@ski-blazek/ui/components/button'
import {
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuItem,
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
import type { HelmetListItem } from '../helmet.types'
import { ActivateHelmetDialog } from './ActivateHelmetDialog'
import { DeleteHelmetDialog } from './DeleteHelmetDialog'
import { EditHelmetDialog } from './EditHelmetDialog'
import { RetireHelmetDialog } from './RetireHelmetDialog'

type HelmetActionsProps = {
	defaultValues: HelmetListItem
}

export const HelmetActions = ({ defaultValues }: HelmetActionsProps) => {
	const [editOpen, setEditOpen] = useState(false)
	const [deleteOpen, setDeleteOpen] = useState(false)
	const [retireOpen, setRetireOpen] = useState(false)
	const [activateOpen, setActivateOpen] = useState(false)

	const isRetired = Boolean(defaultValues.equipmentItem.retiredAt)

	return (
		<>
			<DropdownMenu>
				<DropdownMenuTrigger
					render={<Button variant="ghost" size="icon-sm" aria-label="Další akce" />}
				>
					<EllipsisVerticalIcon />
				</DropdownMenuTrigger>
				<DropdownMenuContent>
					{/* EDIT */}
					<DropdownMenuItem onClick={() => setEditOpen(true)}>
						<PencilIcon />
						Upravit
					</DropdownMenuItem>
					{/* ACTIVATE */}
					{isRetired && (
						<DropdownMenuItem
							className="text-primary focus:text-primary focus:**:text-primary!"
							onClick={() => setActivateOpen(true)}
						>
							<CirclePlusIcon />
							Aktivovat
						</DropdownMenuItem>
					)}
					{/* RETIRE */}
					{!isRetired && (
						<DropdownMenuItem
							className="text-warning focus:text-warning focus:**:text-warning!"
							onClick={() => setRetireOpen(true)}
						>
							<ArchiveIcon />
							Archivovat
						</DropdownMenuItem>
					)}
					{/* DELETE */}
					<DropdownMenuItem variant="destructive" onClick={() => setDeleteOpen(true)}>
						<Trash2Icon />
						Smazat
					</DropdownMenuItem>
				</DropdownMenuContent>
			</DropdownMenu>

			<EditHelmetDialog open={editOpen} onOpenChange={setEditOpen} defaultValues={defaultValues} />
			<DeleteHelmetDialog
				defaultValues={defaultValues}
				open={deleteOpen}
				onOpenChange={setDeleteOpen}
			/>
			<RetireHelmetDialog
				defaultValues={defaultValues}
				open={retireOpen}
				onOpenChange={setRetireOpen}
			/>
			<ActivateHelmetDialog
				defaultValues={defaultValues}
				open={activateOpen}
				onOpenChange={setActivateOpen}
			/>
		</>
	)
}
