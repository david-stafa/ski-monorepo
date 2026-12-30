import type { EquipmentItemType } from '@ski-blazek/db/browser'
import type { ReactNode } from 'react'
import { Panel } from '~/components/ui/Panel'
import { EQUIPMENT_TYPE_LABELS } from '../helpers/equipmentLabels'
import { IdentityTag } from './badges/IdentityTag'

type EquipmentDialogItemProps = {
	type: EquipmentItemType
	/** Length of skis and snowboards, number of boots and helmets. */
	identity: string
	brand: string
	model: string | null
	/** The badges. */
	children?: ReactNode
}

/** The piece a dialog asks about, laid out like the rows it was picked from. */
export const EquipmentDialogItem = ({
	type,
	identity,
	brand,
	model,
	children,
}: EquipmentDialogItemProps) => (
	<Panel className="flex flex-col gap-2 bg-transparent px-3.5 py-3">
		<div className="flex flex-wrap items-center gap-2">
			<IdentityTag>{identity}</IdentityTag>
			<span className="font-medium">{brand}</span>
			{model && <span className="text-muted-foreground">{model}</span>}
		</div>
		<div className="flex flex-wrap items-center gap-2">
			<span className="text-muted-foreground">{EQUIPMENT_TYPE_LABELS[type]}</span>
			{children}
		</div>
	</Panel>
)
