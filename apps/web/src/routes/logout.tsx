import { createFileRoute, redirect } from '@tanstack/react-router'
import { authClient } from '~/lib/auth'

// Signing out is a page, so a form with unsaved changes gets to ask while the
// session still exists and saving still works.
export const Route = createFileRoute('/logout')({
	beforeLoad: async () => {
		await authClient.signOut()
		throw redirect({ to: '/' })
	},
})
