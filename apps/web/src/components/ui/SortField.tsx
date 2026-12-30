import {
	Select,
	SelectContent,
	SelectGroup,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from '@ski-blazek/ui/components/select'
import { useIsMobile } from '@ski-blazek/ui/hooks/use-mobile'
import { FilterField } from './FilterPopover'

export type SortDirection = 'asc' | 'desc'

/** One sortable column, with what each direction means for it. */
export type SortColumn<T extends string> = {
	value: T
	label: string
	asc: string
	desc: string
}

type SortFieldProps<T extends string> = {
	columns: SortColumn<T>[]
	orderBy: T
	orderDirection: SortDirection
	onSortChange: (orderBy: T, orderDirection: SortDirection) => void
}

/** "Řadit" in the "Filtry" popup. Only on a phone, where the rows have no
 * column titles to sort by. */
export const SortField = <T extends string>({
	columns,
	orderBy,
	orderDirection,
	onSortChange,
}: SortFieldProps<T>) => {
	const isMobile = useIsMobile()
	if (!isMobile) return null

	const options = columns.flatMap(({ value: orderBy, label, asc, desc }) => [
		{ value: `${orderBy} asc`, label: `${label}, ${asc}`, orderBy, orderDirection: 'asc' as const },
		{
			value: `${orderBy} desc`,
			label: `${label}, ${desc}`,
			orderBy,
			orderDirection: 'desc' as const,
		},
	])

	return (
		<FilterField label="Řadit" htmlFor="sort">
			<Select
				id="sort"
				items={options}
				value={`${orderBy} ${orderDirection}`}
				onValueChange={(next) => {
					const option = options.find(({ value }) => value === next)
					if (option) onSortChange(option.orderBy, option.orderDirection)
				}}
			>
				<SelectTrigger className="w-full" size="sm">
					<SelectValue />
				</SelectTrigger>
				<SelectContent>
					<SelectGroup>
						{options.map((option) => (
							<SelectItem key={option.value} value={option.value}>
								{option.label}
							</SelectItem>
						))}
					</SelectGroup>
				</SelectContent>
			</Select>
		</FilterField>
	)
}
