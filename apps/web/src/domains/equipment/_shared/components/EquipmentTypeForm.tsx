import type { EquipmentItemType } from '@ski-blazek/db/browser'
import { HelmetForm } from '../../helmet/components/HelmetForm'
import { SkiForm } from '../../ski/components/SkiForm'
import { SkiBootForm } from '../../skiBoot/components/SkiBootForm'
import { SnowboardForm } from '../../snowboard/components/SnowboardForm'
import { SnowboardBootForm } from '../../snowboardBoot/components/SnowboardBootForm'
import type { EquipmentRow } from '../types'

/** With a row it edits that piece, with only a type it adds a new one. */
type EquipmentTypeFormProps = { close: () => void } & (
	| EquipmentRow
	| { type: EquipmentItemType; row?: undefined }
)

export const EquipmentTypeForm = (props: EquipmentTypeFormProps) => {
	switch (props.type) {
		case 'SKI':
			return <SkiForm close={props.close} defaultValues={props.row} />
		case 'SKI_BOOT':
			return <SkiBootForm close={props.close} defaultValues={props.row} />
		case 'SNOWBOARD':
			return <SnowboardForm close={props.close} defaultValues={props.row} />
		case 'SNOWBOARD_BOOT':
			return <SnowboardBootForm close={props.close} defaultValues={props.row} />
		case 'HELMET':
			return <HelmetForm close={props.close} defaultValues={props.row} />
	}
}
