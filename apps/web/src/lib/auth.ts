import { createAuth } from '@ski-blazek/auth/client'
import { apiOrigin } from './apiOrigin'

export const authClient = createAuth({ apiBaseUrl: apiOrigin })

export type AuthResult = { success: true } | { success: false; error: { message: string } }

export const signInWithEmail = async (email: string, password: string): Promise<AuthResult> => {
	const { data, error } = await authClient.signIn.email({
		email,
		password,
	})

	return error
		? {
				success: false,
				error: { message: error.message || 'Sign in failed.' },
			}
		: data
			? { success: true }
			: {
					success: false,
					error: { message: 'Sign in failed.' },
				}
}

export const signUpWithEmail = async (
	name: string,
	email: string,
	password: string,
	image?: string
): Promise<AuthResult> => {
	const { data, error } = await authClient.signUp.email({
		name,
		email,
		password,
		image,
	})

	return error
		? {
				success: false,
				error: { message: error.message || 'Registration out failed.' },
			}
		: data
			? { success: true }
			: {
					success: false,
					error: { message: 'Registration out failed.' },
				}
}

export const signOut = async (): Promise<AuthResult> => {
	const { data, error } = await authClient.signOut()

	return error
		? {
				success: false,
				error: { message: error.message || 'Sign out failed.' },
			}
		: data
			? { success: true }
			: {
					success: false,
					error: { message: 'Sign out failed.' },
				}
}
