import { cn } from '@ski-blazek/ui/lib/utils'
import type { ComponentProps } from 'react'

/** The one bordered surface: tables, people, facts. Adds no padding of its own. */
export const Panel = ({ className, ...props }: ComponentProps<'div'>) => (
	<div className={cn('overflow-clip rounded-xl border bg-background', className)} {...props} />
)
