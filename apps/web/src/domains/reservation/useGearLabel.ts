import type { ReservationDetail } from '@ski-blazek/api/schemas'
import { EquipmentItemType } from '@ski-blazek/db/browser'
import { useQueries } from '@tanstack/react-query'
import { trpc } from '~/lib/trpc'
import { getEquipmentItemLabel } from './helpers/getEquipmentItemLabel'

/**
 * Names a piece of gear by its id, for gear the saved reservation holds. The
 * reservation itself only carries ids. These are the same queries the edit
 * form's gear pickers run, so they share one request.
 */
export const useGearLabel = (reservation: ReservationDetail | undefined) => {
	const results = useQueries({
		queries: reservation
			? Object.values(EquipmentItemType).map((type) =>
					trpc.equipment.equipmentItem.findAvailable.queryOptions({
						type,
						startDate: reservation.startDate,
						endDate: reservation.endDate,
						excludeReservationId: reservation.id,
					})
				)
			: [],
	})
	const items = results.flatMap(({ data }) => data ?? [])

	return (id: string) => {
		const item = items.find((candidate) => candidate.id === id)
		return item ? getEquipmentItemLabel(item) : '…'
	}
}
