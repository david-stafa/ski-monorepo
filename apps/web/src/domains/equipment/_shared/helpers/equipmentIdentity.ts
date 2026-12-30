import type { AvailableItem } from '~/domains/equipment/_shared/types'
import { formatArticleNumber } from './formatArticleNumber'

/** What staff look a piece up by in the store. Skis and snowboards have a
 * number only in the app, nothing on them carries it, so theirs is the length. */
export const equipmentIdentity = (item: AvailableItem) => {
	const board = item.ski ?? item.snowboard
	return board ? `${board.length} cm` : formatArticleNumber(item)
}
