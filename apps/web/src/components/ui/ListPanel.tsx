import { Button } from '@ski-blazek/ui/components/button'
import type { ReactNode } from 'react'
import { itemsWord } from '~/lib/format'
import { CustomItemPerPageSelect, CustomPagination } from './CustomPagination'
import { Panel } from './Panel'

type ListPanelProps = {
	page: number
	itemsPerPage: number
	totalCount: number
	onItemsPerPageChange: (itemsPerPage: number) => void
	/** Shown instead of rows when there are none. */
	emptyText: string
	/** Pass it only while a filter is on: an empty list then offers to clear it. */
	onClearFilters?: () => void
	/** The table, with its header even when it has no rows. */
	children: ReactNode
}

/** The frame of every list page: the table, its empty state, and a footer with
 * the total, the pages and the page size. */
export const ListPanel = ({
	page,
	itemsPerPage,
	totalCount,
	onItemsPerPageChange,
	emptyText,
	onClearFilters,
	children,
}: ListPanelProps) => {
	const firstItem = (page - 1) * itemsPerPage + 1
	const lastItem = Math.min(page * itemsPerPage, totalCount)
	// also true past the last page, e.g. after deleting the only item on it
	const isEmpty = firstItem > totalCount
	const isWholeList = totalCount <= itemsPerPage

	return (
		<Panel>
			{children}

			{isEmpty && (
				// outside the table, so it stays in view when a wide table scrolls sideways
				<div className="flex min-h-50 flex-col items-center justify-center gap-3 p-4 text-center text-sm">
					<p>{emptyText}</p>
					{onClearFilters && (
						<Button variant="outline" onClick={onClearFilters}>
							Vymazat filtry
						</Button>
					)}
				</div>
			)}

			{/* on a phone the page buttons take a row of their own, under the total and the page size */}
			<div className="flex flex-wrap items-center justify-between gap-2 border-t px-3 py-2 text-sm text-muted-foreground sm:flex-nowrap">
				<p className="tabular-nums sm:mr-auto">
					{isEmpty || isWholeList
						? `${totalCount} ${itemsWord(totalCount)}`
						: // "z" takes the genitive, which is "položek" for every total above one
							`${firstItem}–${lastItem} z ${totalCount} položek`}
				</p>
				<div className="order-last flex w-full justify-center empty:hidden sm:order-none sm:w-auto">
					<CustomPagination
						currentPage={page}
						itemsCount={totalCount}
						itemsPerPage={itemsPerPage}
					/>
				</div>
				<CustomItemPerPageSelect
					itemsPerPage={itemsPerPage}
					onValueChange={(value) => onItemsPerPageChange(Number(value))}
				/>
			</div>
		</Panel>
	)
}
