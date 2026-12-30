import { cn } from '@ski-blazek/ui/lib/utils'

/** One block of fields inside a reservation form card. Leave the title off when
 * it would only repeat the labels of the fields. */
export const FormSection = ({
	title,
	className,
	children,
}: {
	title?: string
	className?: string
	children: React.ReactNode
}) => (
	<section className={cn('flex flex-col gap-3 px-3 py-4 md:px-4', className)}>
		{title && <h3 className="text-xs font-semibold text-muted-foreground">{title}</h3>}
		{children}
	</section>
)
