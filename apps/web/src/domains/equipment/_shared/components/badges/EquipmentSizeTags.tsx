import { PropertyTag } from '~/components/ui/PropertyTag'
import { formatCircumference, helmetSizeLabel } from '../../../helmet/helmetOptions'
import type { EquipmentRow } from '../../types'
import { LengthBadge } from './LengthBadge'

/** The size of boots and helmets. Skis and snowboards have none here: their
 * length is what identifies them. */
export const EquipmentSizeTags = ({ equipment: { type, row } }: { equipment: EquipmentRow }) => {
	switch (type) {
		case 'SKI':
		case 'SNOWBOARD':
			return null
		case 'SKI_BOOT':
		case 'SNOWBOARD_BOOT':
			return <LengthBadge length={row.length} unit="mp" />
		case 'HELMET':
			return (
				<>
					{row.size && <PropertyTag>{helmetSizeLabel(row.size)}</PropertyTag>}
					{/* optional until stocktaking fills both ends in */}
					{row.circumferenceMin !== null && row.circumferenceMax !== null && (
						<PropertyTag>
							{formatCircumference(row.circumferenceMin, row.circumferenceMax)}
						</PropertyTag>
					)}
				</>
			)
	}
}
