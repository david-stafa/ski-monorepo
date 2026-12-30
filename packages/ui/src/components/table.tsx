'use client'

import { cn } from '@ski-blazek/ui/lib/utils'
import { ArrowUpDownIcon } from 'lucide-react'
import type * as React from 'react'

function Table({ className, ...props }: React.ComponentProps<'table'>) {
	return (
		<div data-slot="table-container" className="relative w-full overflow-x-auto -outline-offset-2">
			<table
				data-slot="table"
				className={cn('w-full caption-bottom text-sm', className)}
				{...props}
			/>
		</div>
	)
}

function TableHeader({ className, ...props }: React.ComponentProps<'thead'>) {
	return (
		<thead
			data-slot="table-header"
			className={cn('bg-muted/50 [&_tr]:border-b', className)}
			{...props}
		/>
	)
}

function TableBody({ className, ...props }: React.ComponentProps<'tbody'>) {
	return (
		<tbody
			data-slot="table-body"
			className={cn('[&_tr:last-child]:border-0', className)}
			{...props}
		/>
	)
}

function TableFooter({ className, ...props }: React.ComponentProps<'tfoot'>) {
	return (
		<tfoot
			data-slot="table-footer"
			className={cn('border-t bg-muted/50 font-medium [&>tr]:last:border-b-0', className)}
			{...props}
		/>
	)
}

function TableRow({ className, ...props }: React.ComponentProps<'tr'>) {
	return (
		<tr
			data-slot="table-row"
			className={cn(
				'border-b transition-colors hover:bg-muted/50 has-aria-expanded:bg-muted/50 data-[state=selected]:bg-muted',
				className
			)}
			{...props}
		/>
	)
}

function TableHead({ className, ...props }: React.ComponentProps<'th'>) {
	return (
		<th
			data-slot="table-head"
			className={cn(
				'h-10 px-3 text-left align-middle font-medium whitespace-nowrap text-muted-foreground [&:has([role=checkbox])]:pr-0',
				className
			)}
			{...props}
		/>
	)
}

function TableCell({ className, ...props }: React.ComponentProps<'td'>) {
	return (
		<td
			data-slot="table-cell"
			className={cn('p-3 align-middle whitespace-nowrap [&:has([role=checkbox])]:pr-0', className)}
			{...props}
		/>
	)
}

function TableCaption({ className, ...props }: React.ComponentProps<'caption'>) {
	return (
		<caption
			data-slot="table-caption"
			className={cn('mt-4 text-sm text-muted-foreground', className)}
			{...props}
		/>
	)
}

type TableHeadSortableProps = Omit<React.ComponentProps<'th'>, 'onClick'> & {
	/** Called when the title is clicked or pressed with the keyboard. */
	onClick?: () => void
	/** Pass the column's sort direction when active, or `false` when inactive. */
	sorted?: 'asc' | 'desc' | false
}

function TableHeadSortable({
	className,
	children,
	sorted = false,
	onClick,
	...props
}: TableHeadSortableProps) {
	return (
		<th
			data-slot="table-head"
			aria-sort={sorted ? (sorted === 'asc' ? 'ascending' : 'descending') : undefined}
			className={cn(
				'h-10 p-0 text-left align-middle font-medium whitespace-nowrap text-muted-foreground select-none',
				className
			)}
			{...props}
		>
			<button
				type="button"
				onClick={onClick}
				className="flex h-10 w-full cursor-pointer items-center rounded-lg px-3 -outline-offset-4"
			>
				{children}
				<ArrowUpDownIcon
					className={cn(
						'ml-2 size-4 shrink-0 text-primary transition-transform duration-200',
						sorted === 'desc' && 'rotate-180',
						!sorted && 'text-muted-foreground'
					)}
				/>
			</button>
		</th>
	)
}

export {
	Table,
	TableBody,
	TableCaption,
	TableCell,
	TableFooter,
	TableHead,
	TableHeader,
	TableHeadSortable,
	TableRow,
}
