import { formatCircumference, helmetSizeLabel } from '../../helmet/helmetOptions'
import type { EquipmentRow } from '../types'
import { formatArticleNumber } from './formatArticleNumber'

/** The line under the title of a piece's page: what `equipmentIdentity` leaves
 * out. Null only for a helmet nobody has measured yet. */
export const equipmentSecondary = ({ type, row }: EquipmentRow): string | null => {
	switch (type) {
		case 'SKI':
		case 'SNOWBOARD':
			return `Číslo ${formatArticleNumber(row.equipmentItem)}`
		case 'SKI_BOOT':
		case 'SNOWBOARD_BOOT':
			return `Velikost ${row.length} mp`
		case 'HELMET':
			if (row.size) return `Velikost ${helmetSizeLabel(row.size)}`
			if (row.circumferenceMin !== null && row.circumferenceMax !== null) {
				return `Obvod ${formatCircumference(row.circumferenceMin, row.circumferenceMax)}`
			}
			return null
	}
}
