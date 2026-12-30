import { useMutation } from '@tanstack/react-query'
import { notifyError, notifySuccess } from '~/lib/notify'
import { queryClient, trpc } from '~/lib/trpc'
import { formatArticleNumber } from '../_shared/helpers/formatArticleNumber'

/** Invalidate every cached `getSnowboardBoot` list so it refetches after a mutation. */
const invalidateSnowboardBootList = () =>
	queryClient.invalidateQueries({
		queryKey: trpc.equipment.snowboardBoot.list.queryKey(),
	})

/* ---------------------------- Mutations ---------------------------- */

export const useCreateSnowboardBoot = () =>
	useMutation(
		trpc.equipment.snowboardBoot.create.mutationOptions({
			onSuccess: (created) => {
				invalidateSnowboardBootList()
				notifySuccess(
					'Snowboardové boty přidány',
					`Přiděleno číslo ${formatArticleNumber(created.equipmentItem)}.`
				)
			},
			onError: (error) => notifyError('Snowboardové boty se nepodařilo vytvořit', error.message),
		})
	)

export const useUpdateSnowboardBoot = () =>
	useMutation(
		trpc.equipment.snowboardBoot.update.mutationOptions({
			onSuccess: () => {
				invalidateSnowboardBootList()
				// The equipment detail shows the same fields, and can open this edit too.
				queryClient.invalidateQueries({
					queryKey: trpc.equipment.equipmentItem.findReservations.pathKey(),
				})
				notifySuccess('Snowboardové boty upraveny')
			},
			onError: (error) => notifyError('Snowboardové boty se nepodařilo upravit', error.message),
		})
	)
