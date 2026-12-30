import type { EquipmentItemType } from '@ski-blazek/db/browser'
import { Button } from '@ski-blazek/ui/components/button'
import {
	Dialog,
	DialogContent,
	DialogHeader,
	DialogTitle,
	DialogTrigger,
} from '@ski-blazek/ui/components/dialog'
import { useIsMobile } from '@ski-blazek/ui/hooks/use-mobile'
import { PlusIcon } from 'lucide-react'
import { useState } from 'react'
import { EQUIPMENT_TEXTS } from '../helpers/equipmentTexts'
import { equipmentDialogClassName } from './EquipmentForm'
import { EquipmentTypeForm } from './EquipmentTypeForm'

export const AddEquipmentButton = ({ type }: { type: EquipmentItemType }) => {
	const [open, setOpen] = useState(false)
	const isMobile = useIsMobile()
	const { addButton, addTitle } = EQUIPMENT_TEXTS[type]

	return (
		<Dialog open={open} onOpenChange={setOpen} disablePointerDismissal>
			<DialogTrigger
				render={<Button size={isMobile ? 'icon' : 'default'} aria-label={addButton} />}
			>
				<PlusIcon />
				{!isMobile && addButton}
			</DialogTrigger>
			<DialogContent className={equipmentDialogClassName}>
				<DialogHeader>
					<DialogTitle>{addTitle}</DialogTitle>
				</DialogHeader>
				<EquipmentTypeForm type={type} close={() => setOpen(false)} />
			</DialogContent>
		</Dialog>
	)
}
