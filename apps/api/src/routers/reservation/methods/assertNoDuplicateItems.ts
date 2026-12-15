import { TRPCError } from '@trpc/server'
import type { PersonEquipment } from '../../../schemas/reservation'

/** The availability check reads the DB, where nothing of this payload exists
 * yet — so the same item given to two people would pass it for both. */
export const assertNoDuplicateItems = (people: { equipment: PersonEquipment }[]) => {
	const ids = people.flatMap((person) =>
		Object.values(person.equipment).filter((id) => id !== null)
	)
	if (new Set(ids).size !== ids.length) {
		throw new TRPCError({
			code: 'BAD_REQUEST',
			message: 'Stejné vybavení nelze přidat do rezervace dvakrát',
		})
	}
}
