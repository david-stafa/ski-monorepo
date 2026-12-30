import { useMutation } from '@tanstack/react-query'
import { notifyError, notifySuccess } from '~/lib/notify'
import { queryClient, trpc } from '~/lib/trpc'
import { boardName } from '../_shared/helpers/boardName'

/** Invalidate every cached `getSnowboard` list so it refetches after a mutation. */
const invalidateSnowboardList = () =>
	queryClient.invalidateQueries({
		queryKey: trpc.equipment.snowboard.list.queryKey(),
	})

/* ---------------------------- Mutations ---------------------------- */

export const useCreateSnowboard = () =>
	useMutation(
		trpc.equipment.snowboard.create.mutationOptions({
			onSuccess: (created) => {
				invalidateSnowboardList()
				notifySuccess('Snowboard přidán', boardName(created))
			},
			onError: (error) => notifyError('Snowboard se nepodařilo vytvořit', error.message),
		})
	)

export const useUpdateSnowboard = () =>
	useMutation(
		trpc.equipment.snowboard.update.mutationOptions({
			onSuccess: () => {
				invalidateSnowboardList()
				// The equipment detail shows the same fields, and can open this edit too.
				queryClient.invalidateQueries({
					queryKey: trpc.equipment.equipmentItem.findReservations.pathKey(),
				})
				notifySuccess('Snowboard upraven')
			},
			onError: (error) => notifyError('Snowboard se nepodařilo upravit', error.message),
		})
	)
