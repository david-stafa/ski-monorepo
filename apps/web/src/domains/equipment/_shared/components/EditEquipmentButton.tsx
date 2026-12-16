import { Button } from '@ski-blazek/ui/components/button'
import { useIsMobile } from '@ski-blazek/ui/hooks/use-mobile'
import type { inferOutput } from '@trpc/tanstack-react-query'
import { PencilIcon } from 'lucide-react'
import { useState } from 'react'
import type { trpc } from '~/lib/trpc'
import { EditHelmetDialog } from '../../helmet/components/EditHelmetDialog'
import { EditSkiDialog } from '../../ski/components/EditSkiDialog'
import { EditSkiBootDialog } from '../../skiBoot/components/EditSkiBootDialog'
import { EditSnowboardDialog } from '../../snowboard/components/EditSnowboardDialog'
import { EditSnowboardBootDialog } from '../../snowboardBoot/components/EditSnowboardBootDialog'

type EquipmentItem = inferOutput<
	typeof trpc.equipment.equipmentItem.findReservations
>['equipmentItem']

/**
 * "Upravit" on the equipment detail: opens the same edit dialog as the row
 * menu in the list, picked by whichever detail row the item has.
 */
export const EditEquipmentButton = ({ equipmentItem }: { equipmentItem: EquipmentItem }) => {
	const [open, setOpen] = useState(false)
	const isMobile = useIsMobile()
	const dialogProps = { open, onOpenChange: setOpen }

	return (
		<>
			{/* Icon-only on a phone, like the list pages' "Přidat" button */}
			<Button
				size={isMobile ? 'icon-lg' : 'lg'}
				variant="outline"
				aria-label="Upravit"
				className="shrink-0"
				onClick={() => setOpen(true)}
			>
				<PencilIcon data-icon={isMobile ? undefined : 'inline-start'} />
				{!isMobile && 'Upravit'}
			</Button>

			{equipmentItem.ski && <EditSkiDialog {...dialogProps} defaultValues={equipmentItem.ski} />}
			{equipmentItem.skiBoot && (
				<EditSkiBootDialog {...dialogProps} defaultValues={equipmentItem.skiBoot} />
			)}
			{equipmentItem.snowboard && (
				<EditSnowboardDialog {...dialogProps} defaultValues={equipmentItem.snowboard} />
			)}
			{equipmentItem.snowboardBoot && (
				<EditSnowboardBootDialog {...dialogProps} defaultValues={equipmentItem.snowboardBoot} />
			)}
			{equipmentItem.helmet && (
				<EditHelmetDialog {...dialogProps} defaultValues={equipmentItem.helmet} />
			)}
		</>
	)
}
