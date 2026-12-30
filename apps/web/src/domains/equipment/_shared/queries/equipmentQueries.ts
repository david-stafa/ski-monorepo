import { EquipmentItemType } from '@ski-blazek/db/browser'
import { useMutation } from '@tanstack/react-query'
import type { TRPCQueryKeyWithoutPrefix } from '@trpc/tanstack-react-query'
import { itemsWord } from '~/lib/format'
import { notifyError, notifySuccess } from '~/lib/notify'
import { queryClient, trpc } from '~/lib/trpc'

type EquipmentAction = 'delete' | 'retire' | 'unretire'

interface EquipmentMeta {
	/** List query to invalidate after a mutation for this equipment type. */
	invalidate: TRPCQueryKeyWithoutPrefix
	messages: Record<EquipmentAction, { success: string; error: string }> & {
		/** Its success toast says how many, not what. */
		archiveUnchecked: { error: string }
	}
	/**
	 * Ticking a row during the stock check saves in the background and has no
	 * success toast — a toast per row would bury the screen — so only the
	 * failure message is needed.
	 */
	checkError: string
}

/**
 * Single source of truth per equipment type: which list to invalidate and the
 * localized toast messages for each mutation. Typed as `Record<EquipmentItemType, …>`
 * so adding a new equipment type is a compile error until it is filled in here.
 */
const EQUIPMENT_META: Record<EquipmentItemType, EquipmentMeta> = {
	[EquipmentItemType.SKI]: {
		invalidate: trpc.equipment.ski.list.pathKey(),
		messages: {
			delete: {
				success: 'Lyže smazány',
				error: 'Lyže se nepodařilo smazat',
			},
			retire: {
				success: 'Lyže archivovány',
				error: 'Lyže se nepodařilo archivovat',
			},
			unretire: {
				success: 'Lyže aktivovány',
				error: 'Lyže se nepodařilo aktivovat',
			},
			archiveUnchecked: { error: 'Nezkontrolované lyže se nepodařilo archivovat' },
		},
		checkError: 'Stav kontroly lyží se nepodařilo změnit',
	},
	[EquipmentItemType.SKI_BOOT]: {
		invalidate: trpc.equipment.skiBoot.list.pathKey(),
		messages: {
			delete: {
				success: 'Lyžařské boty smazány',
				error: 'Lyžařské boty se nepodařilo smazat',
			},
			retire: {
				success: 'Lyžařské boty archivovány',
				error: 'Lyžařské boty se nepodařilo archivovat',
			},
			unretire: {
				success: 'Lyžařské boty aktivovány',
				error: 'Lyžařské boty se nepodařilo aktivovat',
			},
			archiveUnchecked: { error: 'Nezkontrolované lyžařské boty se nepodařilo archivovat' },
		},
		checkError: 'Stav kontroly lyžařských bot se nepodařilo změnit',
	},
	[EquipmentItemType.SNOWBOARD]: {
		invalidate: trpc.equipment.snowboard.list.pathKey(),
		messages: {
			delete: {
				success: 'Snowboard smazán',
				error: 'Snowboard se nepodařilo smazat',
			},
			retire: {
				success: 'Snowboard archivován',
				error: 'Snowboard se nepodařilo archivovat',
			},
			unretire: {
				success: 'Snowboard aktivován',
				error: 'Snowboard se nepodařilo aktivovat',
			},
			archiveUnchecked: { error: 'Nezkontrolované snowboardy se nepodařilo archivovat' },
		},
		checkError: 'Stav kontroly snowboardu se nepodařilo změnit',
	},
	[EquipmentItemType.SNOWBOARD_BOOT]: {
		invalidate: trpc.equipment.snowboardBoot.list.pathKey(),
		messages: {
			delete: {
				success: 'Snowboardové boty smazány',
				error: 'Snowboardové boty se nepodařilo smazat',
			},
			retire: {
				success: 'Snowboardové boty archivovány',
				error: 'Snowboardové boty se nepodařilo archivovat',
			},
			unretire: {
				success: 'Snowboardové boty aktivovány',
				error: 'Snowboardové boty se nepodařilo aktivovat',
			},
			archiveUnchecked: { error: 'Nezkontrolované snowboardové boty se nepodařilo archivovat' },
		},
		checkError: 'Stav kontroly snowboardových bot se nepodařilo změnit',
	},
	[EquipmentItemType.HELMET]: {
		invalidate: trpc.equipment.helmet.list.pathKey(),
		messages: {
			delete: {
				success: 'Helma smazána',
				error: 'Helmu se nepodařilo smazat',
			},
			retire: {
				success: 'Helma archivována',
				error: 'Helmu se nepodařilo archivovat',
			},
			unretire: {
				success: 'Helma aktivována',
				error: 'Helmu se nepodařilo aktivovat',
			},
			archiveUnchecked: { error: 'Nezkontrolované helmy se nepodařilo archivovat' },
		},
		checkError: 'Stav kontroly helmy se nepodařilo změnit',
	},
}

export const useDeleteItem = (type: EquipmentItemType) => {
	const { invalidate, messages } = EQUIPMENT_META[type]

	return useMutation(
		trpc.equipment.equipmentItem.delete.mutationOptions({
			onSuccess: () => {
				queryClient.invalidateQueries({ queryKey: invalidate })
				notifySuccess(messages.delete.success)
			},
			onError: (error) => notifyError(messages.delete.error, error.message),
		})
	)
}

export const useRetireItem = (type: EquipmentItemType) => {
	const { invalidate, messages } = EQUIPMENT_META[type]

	return useMutation(
		trpc.equipment.equipmentItem.retire.mutationOptions({
			onSuccess: () => {
				queryClient.invalidateQueries({ queryKey: invalidate })
				// The equipment detail shows the archived state too
				queryClient.invalidateQueries({
					queryKey: trpc.equipment.equipmentItem.findReservations.pathKey(),
				})
				notifySuccess(messages.retire.success)
			},
			onError: (error) => notifyError(messages.retire.error, error.message),
		})
	)
}

export const useUnretireItem = (type: EquipmentItemType) => {
	const { invalidate, messages } = EQUIPMENT_META[type]

	return useMutation(
		trpc.equipment.equipmentItem.unretire.mutationOptions({
			onSuccess: () => {
				queryClient.invalidateQueries({ queryKey: invalidate })
				// The equipment detail shows the archived state too
				queryClient.invalidateQueries({
					queryKey: trpc.equipment.equipmentItem.findReservations.pathKey(),
				})
				notifySuccess(messages.unretire.success)
			},
			onError: (error) => notifyError(messages.unretire.error, error.message),
		})
	)
}

/**
 * Ticking one item off during the stock check. No success toast — a toast per
 * row would bury the screen during an inventura — so the list invalidation is
 * the only feedback, plus the row turning green.
 */
export const useSetChecked = (type: EquipmentItemType) => {
	const { invalidate, checkError } = EQUIPMENT_META[type]

	return useMutation(
		trpc.equipment.equipmentItem.setChecked.mutationOptions({
			onSuccess: () => queryClient.invalidateQueries({ queryKey: invalidate }),
			onError: (error) => notifyError(checkError, error.message),
		})
	)
}

/** Closing the stock check: archive everything of this type that never turned up. */
export const useArchiveUnchecked = (type: EquipmentItemType) => {
	const { invalidate, messages } = EQUIPMENT_META[type]

	return useMutation(
		trpc.equipment.equipmentItem.archiveUnchecked.mutationOptions({
			onSuccess: ({ count }) => {
				queryClient.invalidateQueries({ queryKey: invalidate })
				queryClient.invalidateQueries({
					queryKey: trpc.equipment.equipmentItem.previewStockSweep.pathKey(),
				})
				notifySuccess(`Archivováno: ${count} ${itemsWord(count)}`)
			},
			onError: (error) => notifyError(messages.archiveUnchecked.error, error.message),
		})
	)
}
