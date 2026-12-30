import { TableHeadSortable } from '@ski-blazek/ui/components/table'
import type { ReactNode } from 'react'

type SortDirection = 'asc' | 'desc'

type SortHeadProps<T extends string> = {
	/** The `orderBy` this column sorts by. */
	column: NoInfer<T>
	filters: { orderBy: T; orderDirection: SortDirection }
	/*  Method syntax on purpose: it lets each page pass its own `setFilters`.  */
	setFilters(filters: { orderBy: NoInfer<T>; orderDirection: SortDirection; page: number }): void
	className?: string
	children: ReactNode
}

/** A column header that sorts its list: ascending first, descending on the
 * second click. */
export const SortHead = <T extends string>({
	column,
	filters,
	setFilters,
	className,
	children,
}: SortHeadProps<T>) => {
	const direction = filters.orderBy === column ? filters.orderDirection : false

	return (
		<TableHeadSortable
			sorted={direction}
			onClick={() =>
				setFilters({
					orderBy: column,
					orderDirection: direction === 'asc' ? 'desc' : 'asc',
					page: 1,
				})
			}
			className={className}
		>
			{children}
		</TableHeadSortable>
	)
}
