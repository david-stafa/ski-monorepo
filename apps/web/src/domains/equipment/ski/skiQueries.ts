import { useMutation } from '@tanstack/react-query'
import { notifyError, notifySuccess } from '~/lib/notify'
import { queryClient, trpc } from '~/lib/trpc'
import { boardName } from '../_shared/helpers/boardName'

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
				notifySuccess('Lyže přidány', boardName(created))
			},
			onError: (error) => notifyError('Lyže se nepodařilo vytvořit', error.message),
		})
	)

export const useUpdateSki = () =>
	useMutation(
		trpc.equipment.ski.update.mutationOptions({
			onSuccess: () => {
				invalidateSkiList()
				// The equipment detail shows the same fields, and can open this edit too.
				queryClient.invalidateQueries({
					queryKey: trpc.equipment.equipmentItem.findReservations.pathKey(),
				})
				notifySuccess('Lyže upraveny')
			},
			onError: (error) => notifyError('Lyže se nepodařilo upravit', error.message),
		})
	)
