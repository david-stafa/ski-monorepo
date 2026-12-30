import { mergeProps } from '@base-ui/react/merge-props'
import { useRender } from '@base-ui/react/use-render'
import { cn } from '@ski-blazek/ui/lib/utils'
import { cva, type VariantProps } from 'class-variance-authority'

const badgeVariants = cva(
	'group/badge inline-flex h-5 w-fit shrink-0 items-center justify-center gap-1 overflow-hidden rounded-3xl border border-transparent px-2 py-0.5 text-xs font-medium whitespace-nowrap transition-all focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 has-data-[icon=inline-end]:pr-1.5 has-data-[icon=inline-start]:pl-1.5 aria-invalid:border-destructive aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 [&>svg]:pointer-events-none [&>svg]:size-3!',
	{
		variants: {
			variant: {
				secondary: 'bg-secondary text-secondary-foreground [a]:hover:bg-secondary/80',
				outline: 'border-border text-foreground [a]:hover:bg-muted [a]:hover:text-muted-foreground',
				struck: 'border-border text-muted-foreground line-through',
				success:
					'bg-success/10 text-success focus-visible:ring-success/20 dark:bg-success/20 dark:focus-visible:ring-success/40 [a]:hover:bg-success/20',
				blue: 'bg-blue-50 text-blue-700 dark:bg-blue-950 dark:text-blue-300 [a]:hover:bg-blue-100 dark:[a]:hover:bg-blue-900',
				cyan: 'bg-cyan-50 text-cyan-700 dark:bg-cyan-950 dark:text-cyan-300 [a]:hover:bg-cyan-100 dark:[a]:hover:bg-cyan-900',
				violet:
					'bg-violet-50 text-violet-700 dark:bg-violet-950 dark:text-violet-300 [a]:hover:bg-violet-100 dark:[a]:hover:bg-violet-900',
				// Escalating attention: outline < soft fill < solid
				amberOutline:
					'border-[1.5px] border-amber-500 bg-transparent text-amber-800 dark:border-amber-400 dark:text-amber-300 [a]:hover:bg-amber-50 dark:[a]:hover:bg-amber-950',
				orange:
					'border-orange-400 bg-orange-200 text-orange-900 dark:border-orange-700 dark:bg-orange-900/60 dark:text-orange-100 [a]:hover:bg-orange-300 dark:[a]:hover:bg-orange-900',
				redSolid:
					'border-red-700 bg-red-700 text-white dark:border-red-600 dark:bg-red-600 [a]:hover:bg-red-800 dark:[a]:hover:bg-red-700',
			},
		},
		defaultVariants: {
			variant: 'outline',
		},
	}
)

function Badge({
	className,
	variant = 'outline',
	render,
	...props
}: useRender.ComponentProps<'span'> & VariantProps<typeof badgeVariants>) {
	return useRender({
		defaultTagName: 'span',
		props: mergeProps<'span'>(
			{
				className: cn(badgeVariants({ variant }), className),
			},
			props
		),
		render,
		state: {
			slot: 'badge',
			variant,
		},
	})
}

export { Badge, badgeVariants }
