import {
	Pagination,
	PaginationContent,
	PaginationEllipsis,
	PaginationItem,
	PaginationLink,
} from '@ski-blazek/ui/components/pagination'
import {
	Select,
	SelectContent,
	SelectGroup,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from '@ski-blazek/ui/components/select'
import { cn } from '@ski-blazek/ui/lib/utils'
import { Link } from '@tanstack/react-router'
import { ChevronLeftIcon, ChevronRightIcon } from 'lucide-react'

/**
 * Which page buttons to show: the first page, the last page, and the current
 * page with one neighbour on each side. Anything skipped becomes a 'gap' (…).
 *
 * Page 9 of 30  →  1 … 8 9 10 … 30
 *
 * A gap that would hide just one page shows that page instead, since the
 * number takes the same space as the "…" would.
 */
function getVisiblePages(currentPage: number, totalPages: number): (number | 'gap')[] {
	const wanted = new Set([1, currentPage - 1, currentPage, currentPage + 1, totalPages])
	const sorted = [...wanted].filter((page) => page >= 1 && page <= totalPages).sort((a, b) => a - b)

	const result: (number | 'gap')[] = []
	let previous = 0
	for (const page of sorted) {
		if (page - previous === 2) result.push(previous + 1)
		if (page - previous > 2) result.push('gap')
		result.push(page)
		previous = page
	}
	return result
}

type CustomPaginationProps = {
	currentPage: number
	itemsCount: number
	itemsPerPage: number
}

export const CustomPagination = ({
	currentPage,
	itemsCount,
	itemsPerPage,
}: CustomPaginationProps) => {
	const totalPages = Math.ceil(itemsCount / itemsPerPage)
	const pages = getVisiblePages(currentPage, totalPages)

	// nothing to page through, unless this is a page past the end and needs a way back
	if (totalPages === 0 || (totalPages === 1 && currentPage === 1)) return null

	return (
		<Pagination aria-label="Stránkování">
			{/* no gaps on a phone, where up to nine buttons share one row; the invisible
			    `after` makes them easier to tap only up and down, so they don't overlap */}
			<PaginationContent className="gap-0 sm:gap-1 [&_a]:relative [&_a]:after:absolute [&_a]:after:inset-x-0 [&_a]:after:-inset-y-1">
				{/* Previous page */}
				<PaginationItem>
					<PaginationLink
						aria-label="Předchozí stránka"
						render={
							<Link
								to="."
								search={(prev) => ({
									...prev,
									page: currentPage - 1,
									itemsPerPage,
								})}
								disabled={currentPage === 1}
								className={cn(currentPage === 1 && 'invisible')}
							/>
						}
					>
						<ChevronLeftIcon />
					</PaginationLink>
				</PaginationItem>

				{/* Pages */}
				{pages.map((page, index) =>
					page === 'gap' ? (
						// A gap never moves on its own, so its position is a stable key.
						<PaginationItem key={`gap-${index}`}>
							<PaginationEllipsis />
						</PaginationItem>
					) : (
						<PaginationItem key={page}>
							<PaginationLink
								isActive={currentPage === page}
								render={<Link to="." search={(prev) => ({ ...prev, page, itemsPerPage })} />}
							>
								{page}
							</PaginationLink>
						</PaginationItem>
					)
				)}

				{/* Next page */}
				<PaginationItem>
					<PaginationLink
						aria-label="Další stránka"
						render={
							<Link
								to="."
								search={(prev) => ({
									...prev,
									page: currentPage + 1,
									itemsPerPage,
								})}
								disabled={currentPage >= totalPages}
								className={cn(currentPage >= totalPages && 'invisible')}
							/>
						}
					>
						<ChevronRightIcon />
					</PaginationLink>
				</PaginationItem>
			</PaginationContent>
		</Pagination>
	)
}

export const CustomItemPerPageSelect = ({
	onValueChange,
	itemsPerPage,
}: {
	onValueChange: (value: string) => void
	itemsPerPage: number
}) => {
	return (
		<Select
			value={String(itemsPerPage)}
			// Base UI widens the value to `string | null`; this Select is never cleared.
			onValueChange={(value) => {
				if (value !== null) onValueChange(value)
			}}
		>
			<SelectTrigger aria-label="Položek na stránku" className="text-foreground">
				<SelectValue />
			</SelectTrigger>
			<SelectContent>
				<SelectGroup>
					<SelectItem value="10">10</SelectItem>
					<SelectItem value="25">25</SelectItem>
					<SelectItem value="50">50</SelectItem>
					<SelectItem value="100">100</SelectItem>
				</SelectGroup>
			</SelectContent>
		</Select>
	)
}
