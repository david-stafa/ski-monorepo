import { toast } from '@ski-blazek/ui/components/toast'

/** What failed, then why (usually the API's message). */
export const notifyError = (title: string, reason: string) =>
	toast.add({ title, description: reason, type: 'error' })

/** Leave the description out when it would only repeat the title. */
export const notifySuccess = (title: string, description?: string) =>
	toast.add({ title, description, type: 'success' })
