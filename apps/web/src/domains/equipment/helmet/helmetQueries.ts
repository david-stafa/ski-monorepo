import { useMutation } from '@tanstack/react-query'
import { notifyError, notifySuccess } from '~/lib/notify'
import { queryClient, trpc } from '~/lib/trpc'
import { formatArticleNumber } from '../_shared/helpers/formatArticleNumber'

/** Invalidate every cached `getHelmet` list so it refetches after a mutation. */
const invalidateHelmetList = () =>
	queryClient.invalidateQueries({
		queryKey: trpc.equipment.helmet.list.queryKey(),
	})

/* ---------------------------- Mutations ---------------------------- */

export const useCreateHelmet = () =>
	useMutation(
		trpc.equipment.helmet.create.mutationOptions({
			onSuccess: (created) => {
				invalidateHelmetList()
				notifySuccess(
					'Helma přidána',
					`Přiděleno číslo ${formatArticleNumber(created.equipmentItem)}.`
				)
			},
			onError: (error) => notifyError(error.message, 'Nepodařilo se vytvořit helmu.'),
		})
	)

export const useUpdateHelmet = () =>
	useMutation(
		trpc.equipment.helmet.update.mutationOptions({
			onSuccess: () => {
				invalidateHelmetList()
				// The equipment detail shows the same fields, and can open this edit too.
				queryClient.invalidateQueries({
					queryKey: trpc.equipment.equipmentItem.findReservations.queryKey(),
				})
				notifySuccess('Helma upravena', 'Helma byla úspěšně upravena.')
			},
			onError: (error) => notifyError(error.message, 'Nepodařilo se upravit helmu.'),
		})
	)
