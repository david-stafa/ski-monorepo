import { useMutation } from '@tanstack/react-query'
import { notifyError, notifySuccess } from '~/lib/notify'
import { queryClient, trpc } from '~/lib/trpc'
import { formatArticleNumber } from '../_shared/helpers/formatArticleNumber'

/** Invalidate every cached `getSki` list so it refetches after a mutation. */
const invalidateSkiList = () =>
	queryClient.invalidateQueries({
		queryKey: trpc.equipment.ski.list.queryKey(),
	})

/* ---------------------------- Mutations ---------------------------- */

export const useCreateSki = () =>
	useMutation(
		trpc.equipment.ski.create.mutationOptions({
			onSuccess: (created) => {
				invalidateSkiList()
				notifySuccess(
					'Lyže přidány',
					`Přiděleno číslo ${formatArticleNumber(created.equipmentItem)}.`
				)
			},
			onError: (error) => notifyError(error.message, 'Nepodařilo se vytvořit lyže.'),
		})
	)

export const useUpdateSki = () =>
	useMutation(
		trpc.equipment.ski.update.mutationOptions({
			onSuccess: () => {
				invalidateSkiList()
				// The equipment detail shows the same fields, and can open this edit too.
				queryClient.invalidateQueries({
					queryKey: trpc.equipment.equipmentItem.findReservations.queryKey(),
				})
				notifySuccess('Lyže upraveny', 'Lyže byly úspěšně upraveny.')
			},
			onError: (error) => notifyError(error.message, 'Nepodařilo se upravit lyže.'),
		})
	)
