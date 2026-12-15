import type { EquipmentItemType } from '@ski-blazek/db/browser'
import { useQuery } from '@tanstack/react-query'
import { useMemo } from 'react'
import { ComboboxField } from '~/components/form/SharedFormFields'
import { trpc } from '~/lib/trpc'
import { getEquipmentItemLabel } from '../helpers/getEquipmentItemLabel'
import { EquipmentItemOptionLabel } from './EquipmentItemOptionLabel'

export const EquipmentComboboxField = ({
	label,
	type,
	startDate,
	endDate,
	excludeReservationId,
	takenIds,
	...props
}: {
	label: string
	type: EquipmentItemType
	startDate: Date
	endDate: Date
	/** Set when editing — keeps the gear this reservation already holds in the
	 * list, which it would otherwise filter out as booked. */
	excludeReservationId?: string
	/** Items another person in this reservation already holds. */
	takenIds: string[]
} & Omit<React.ComponentProps<typeof ComboboxField>, 'options' | 'isLoading'>) => {
	const { data, isLoading } = useQuery(
		trpc.equipment.equipmentItem.findAvailable.queryOptions({
			type,
			startDate,
			endDate,
			excludeReservationId,
		})
	)

	// Memoised: `ComboboxField` compares the selected option by identity to decide
	// whether the selection changed, so rebuilding this array on every render
	// would clear the input mid-keystroke. `takenIds` is a fresh array each
	// render, hence the string key.
	const takenKey = takenIds.join()
	const options = useMemo(
		() =>
			(data ?? []).map((item) => ({
				value: item.id,
				label: getEquipmentItemLabel(item),
				content: <EquipmentItemOptionLabel item={item} />,
				disabled: takenKey.split(',').includes(item.id),
			})),
		[data, takenKey]
	)

	return <ComboboxField label={label} options={options} isLoading={isLoading} {...props} />
}
