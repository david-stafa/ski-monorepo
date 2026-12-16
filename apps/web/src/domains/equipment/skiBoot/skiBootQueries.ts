import { useMutation } from '@tanstack/react-query'
import { notifyError, notifySuccess } from '~/lib/notify'
import { queryClient, trpc } from '~/lib/trpc'
import { formatArticleNumber } from '../_shared/helpers/formatArticleNumber'

/** Invalidate every cached `getSki` list so it refetches after a mutation. */
const invalidateSkiBootList = () =>
	queryClient.invalidateQueries({
		queryKey: trpc.equipment.skiBoot.list.queryKey(),
	})

/* ---------------------------- Mutations ---------------------------- */

export const useCreateSkiBoot = () =>
	useMutation(
		trpc.equipment.skiBoot.create.mutationOptions({
			onSuccess: (created) => {
				invalidateSkiBootList()
				notifySuccess(
					'Lyžařská bota přidána',
					`Přiděleno číslo ${formatArticleNumber(created.equipmentItem)}.`
				)
			},
			onError: (error) => notifyError(error.message, 'Nepodařilo se vytvořit lyžařskou botu.'),
		})
	)

export const useUpdateSkiBoot = () =>
	useMutation(
		trpc.equipment.skiBoot.update.mutationOptions({
			onSuccess: () => {
				invalidateSkiBootList()
				// The equipment detail shows the same fields, and can open this edit too.
				queryClient.invalidateQueries({
					queryKey: trpc.equipment.equipmentItem.findReservations.queryKey(),
				})
				notifySuccess('Lyžařská bot upravena', 'Lyžařská bot byla úspěšně upravena.')
			},
			onError: (error) => notifyError(error.message, 'Nepodařilo se upravit lyžařskou botu.'),
		})
	)
