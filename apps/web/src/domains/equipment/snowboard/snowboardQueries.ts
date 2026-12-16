import { useMutation } from '@tanstack/react-query'
import { notifyError, notifySuccess } from '~/lib/notify'
import { queryClient, trpc } from '~/lib/trpc'
import { formatArticleNumber } from '../_shared/helpers/formatArticleNumber'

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
				notifySuccess(
					'Snowboard přidán',
					`Přiděleno číslo ${formatArticleNumber(created.equipmentItem)}.`
				)
			},
			onError: (error) => notifyError(error.message, 'Nepodařilo se vytvořit snowboard.'),
		})
	)

export const useUpdateSnowboard = () =>
	useMutation(
		trpc.equipment.snowboard.update.mutationOptions({
			onSuccess: () => {
				invalidateSnowboardList()
				// The equipment detail shows the same fields, and can open this edit too.
				queryClient.invalidateQueries({
					queryKey: trpc.equipment.equipmentItem.findReservations.queryKey(),
				})
				notifySuccess('Snowboard upraven', 'Snowboard byl úspěšně upraven.')
			},
			onError: (error) => notifyError(error.message, 'Nepodařilo se upravit snowboard.'),
		})
	)
