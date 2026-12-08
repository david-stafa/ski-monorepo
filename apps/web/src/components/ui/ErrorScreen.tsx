import { Button } from '@ski-blazek/ui/components/button'
import { TypographyP } from '@ski-blazek/ui/components/typography'
import { type ErrorComponentProps, useRouter } from '@tanstack/react-router'
import { ButtonLink } from '~/components/ui/button-link'

export const ErrorScreen = ({ error }: ErrorComponentProps) => {
	const router = useRouter()

	return (
		<div className="flex min-h-dvh flex-col items-center justify-center gap-4 bg-background p-4 text-foreground">
			<TypographyP>Něco se pokazilo. Zkuste to prosím znovu.</TypographyP>
			<div className="flex gap-2">
				{/* reset() alone rethrows a failed loader; invalidate() reruns it and resets the boundary too */}
				<Button onClick={() => router.invalidate()}>Zkusit znovu</Button>
				<ButtonLink to="/" variant="outline">
					Domů
				</ButtonLink>
			</div>
			{/* biome-ignore lint/suspicious/noUndeclaredEnvVars: DEV is a Vite compile-time constant, not a Turbo env var */}
			{import.meta.env.DEV && (
				<div className="max-w-full">
					<p className="text-destructive">{error.name}</p>
					<p className="text-destructive">{error.message}</p>
					<p className="whitespace-pre-wrap text-muted-foreground text-sm">{error.stack}</p>
				</div>
			)}
		</div>
	)
}
