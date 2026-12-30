import type { EquipmentItemType } from '@ski-blazek/db/browser'
import type { EquipmentRow } from '../types'
import { formatArticleNumber } from './formatArticleNumber'

/** Skis and snowboards have a number only in the app, nothing on them carries
 * it, so staff look them up by length. */
export const leadsWithLength = (type: EquipmentItemType) => type === 'SKI' || type === 'SNOWBOARD'

/** What staff look a piece up by in the store: its length or its number. */
export const equipmentIdentity = ({ type, row }: EquipmentRow) =>
	leadsWithLength(type) && 'length' in row
		? `${row.length} cm`
		: formatArticleNumber(row.equipmentItem)
