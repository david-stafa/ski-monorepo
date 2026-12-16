import { EquipmentItemType } from '@ski-blazek/db/browser'
import { Button } from '@ski-blazek/ui/components/button'
import {
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuItem,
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
import { ActivateHelmetDialog } from '../../helmet/components/ActivateHelmetDialog'
import { DeleteHelmetDialog } from '../../helmet/components/DeleteHelmetDialog'
import { EditHelmetDialog } from '../../helmet/components/EditHelmetDialog'
import { RetireHelmetDialog } from '../../helmet/components/RetireHelmetDialog'
import { ActivateSkiDialog } from '../../ski/components/ActivateSkiDialog'
import { DeleteSkiDialog } from '../../ski/components/DeleteSkiDialog'
import { EditSkiDialog } from '../../ski/components/EditSkiDialog'
import { RetireSkiDialog } from '../../ski/components/RetireSkiDialog'
import { ActivateSkiBootDialog } from '../../skiBoot/components/ActivateSkiBootDialog'
import { DeleteSkiBootDialog } from '../../skiBoot/components/DeleteSkiBootDialog'
import { EditSkiBootDialog } from '../../skiBoot/components/EditSkiBootDialog'
import { RetireSkiBootDialog } from '../../skiBoot/components/RetireSkiBootDialog'
import { ActivateSnowboardDialog } from '../../snowboard/components/ActivateSnowboardDialog'
import { DeleteSnowboardDialog } from '../../snowboard/components/DeleteSnowboardDialog'
import { EditSnowboardDialog } from '../../snowboard/components/EditSnowboardDialog'
import { RetireSnowboardDialog } from '../../snowboard/components/RetireSnowboardDialog'
import { ActivateSnowboardBootDialog } from '../../snowboardBoot/components/ActivateSnowboardBootDialog'
import { DeleteSnowboardBootDialog } from '../../snowboardBoot/components/DeleteSnowboardBootDialog'
import { EditSnowboardBootDialog } from '../../snowboardBoot/components/EditSnowboardBootDialog'
import { RetireSnowboardBootDialog } from '../../snowboardBoot/components/RetireSnowboardBootDialog'

type EquipmentItem = inferOutput<
	typeof trpc.equipment.equipmentItem.findReservations
>['equipmentItem']

type Dialog = 'edit' | 'retire' | 'activate' | 'delete'

/** Where to go once the item is deleted: the list it belongs to. */
const LIST_ROUTES = {
	[EquipmentItemType.SKI]: '/equipment/ski',
	[EquipmentItemType.SKI_BOOT]: '/equipment/ski-boot',
	[EquipmentItemType.SNOWBOARD]: '/equipment/snowboard',
	[EquipmentItemType.SNOWBOARD_BOOT]: '/equipment/snowboard-boot',
	[EquipmentItemType.HELMET]: '/equipment/helmet',
} as const satisfies Record<EquipmentItemType, string>

/**
 * The equipment detail's actions: "Upravit" up front, the rest in the "⋯"
 * menu, the same ones and the same dialogs as the row menu in the list.
 */
export const EquipmentDetailActions = ({ equipmentItem }: { equipmentItem: EquipmentItem }) => {
	const [openDialog, setOpenDialog] = useState<Dialog | null>(null)
	const isMobile = useIsMobile()
	const navigate = useNavigate()

	const isRetired = Boolean(equipmentItem.retiredAt)
	const dialogProps = (dialog: Dialog) => ({
		open: openDialog === dialog,
		onOpenChange: (open: boolean) => setOpenDialog(open ? dialog : null),
	})
	// The item is gone, so its detail page would only show "not found"
	const onDeleted = () => navigate({ to: LIST_ROUTES[equipmentItem.type] })

	// The list's dialogs take a list row: the detail row with its equipment item
	const { ski, skiBoot, snowboard, snowboardBoot, helmet } = equipmentItem

	return (
		<div className="flex shrink-0 gap-2">
			{/* Icon-only on a phone, like the list pages' "Přidat" button */}
			<Button
				size={isMobile ? 'icon-lg' : 'lg'}
				variant="outline"
				aria-label="Upravit"
				onClick={() => setOpenDialog('edit')}
			>
				<PencilIcon data-icon={isMobile ? undefined : 'inline-start'} />
				{!isMobile && 'Upravit'}
			</Button>

			<DropdownMenu>
				<DropdownMenuTrigger
					render={<Button variant="outline" size="icon-lg" aria-label="Další akce" />}
				>
					<EllipsisVerticalIcon />
				</DropdownMenuTrigger>
				<DropdownMenuContent align="end" className="w-auto">
					{isRetired ? (
						<DropdownMenuItem
							className="text-primary focus:text-primary focus:**:text-primary!"
							onClick={() => setOpenDialog('activate')}
						>
							<CirclePlusIcon />
							Aktivovat
						</DropdownMenuItem>
					) : (
						<DropdownMenuItem
							className="text-warning focus:text-warning focus:**:text-warning!"
							onClick={() => setOpenDialog('retire')}
						>
							<ArchiveIcon />
							Archivovat
						</DropdownMenuItem>
					)}
					<DropdownMenuItem variant="destructive" onClick={() => setOpenDialog('delete')}>
						<Trash2Icon />
						Smazat
					</DropdownMenuItem>
				</DropdownMenuContent>
			</DropdownMenu>

			{/*  Outside the menu, so closing the menu doesn't unmount the dialogs  */}
			{ski && (
				<>
					<EditSkiDialog {...dialogProps('edit')} defaultValues={ski} />
					<RetireSkiDialog {...dialogProps('retire')} defaultValues={{ ...ski, equipmentItem }} />
					<ActivateSkiDialog
						{...dialogProps('activate')}
						defaultValues={{ ...ski, equipmentItem }}
					/>
					<DeleteSkiDialog
						{...dialogProps('delete')}
						defaultValues={{ ...ski, equipmentItem }}
						onDeleted={onDeleted}
					/>
				</>
			)}
			{skiBoot && (
				<>
					<EditSkiBootDialog {...dialogProps('edit')} defaultValues={skiBoot} />
					<RetireSkiBootDialog
						{...dialogProps('retire')}
						defaultValues={{ ...skiBoot, equipmentItem }}
					/>
					<ActivateSkiBootDialog
						{...dialogProps('activate')}
						defaultValues={{ ...skiBoot, equipmentItem }}
					/>
					<DeleteSkiBootDialog
						{...dialogProps('delete')}
						defaultValues={{ ...skiBoot, equipmentItem }}
						onDeleted={onDeleted}
					/>
				</>
			)}
			{snowboard && (
				<>
					<EditSnowboardDialog {...dialogProps('edit')} defaultValues={snowboard} />
					<RetireSnowboardDialog
						{...dialogProps('retire')}
						defaultValues={{ ...snowboard, equipmentItem }}
					/>
					<ActivateSnowboardDialog
						{...dialogProps('activate')}
						defaultValues={{ ...snowboard, equipmentItem }}
					/>
					<DeleteSnowboardDialog
						{...dialogProps('delete')}
						defaultValues={{ ...snowboard, equipmentItem }}
						onDeleted={onDeleted}
					/>
				</>
			)}
			{snowboardBoot && (
				<>
					<EditSnowboardBootDialog {...dialogProps('edit')} defaultValues={snowboardBoot} />
					<RetireSnowboardBootDialog
						{...dialogProps('retire')}
						defaultValues={{ ...snowboardBoot, equipmentItem }}
					/>
					<ActivateSnowboardBootDialog
						{...dialogProps('activate')}
						defaultValues={{ ...snowboardBoot, equipmentItem }}
					/>
					<DeleteSnowboardBootDialog
						{...dialogProps('delete')}
						defaultValues={{ ...snowboardBoot, equipmentItem }}
						onDeleted={onDeleted}
					/>
				</>
			)}
			{helmet && (
				<>
					<EditHelmetDialog {...dialogProps('edit')} defaultValues={helmet} />
					<RetireHelmetDialog
						{...dialogProps('retire')}
						defaultValues={{ ...helmet, equipmentItem }}
					/>
					<ActivateHelmetDialog
						{...dialogProps('activate')}
						defaultValues={{ ...helmet, equipmentItem }}
					/>
					<DeleteHelmetDialog
						{...dialogProps('delete')}
						defaultValues={{ ...helmet, equipmentItem }}
						onDeleted={onDeleted}
					/>
				</>
			)}
		</div>
	)
}
