import type {
	ArchivedFilter,
	CheckedFilter,
	GenderFilter,
	PropertyFilter,
} from '@ski-blazek/api/schemas'
import { Button } from '@ski-blazek/ui/components/button'
import { Label } from '@ski-blazek/ui/components/label'
import { Popover, PopoverContent, PopoverTrigger } from '@ski-blazek/ui/components/popover'
import {
	Select,
	SelectContent,
	SelectGroup,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from '@ski-blazek/ui/components/select'
import { useIsMobile } from '@ski-blazek/ui/hooks/use-mobile'
import { ListFilterIcon } from 'lucide-react'
import type { EquipmentFilters } from '../helpers/equipmentFilters'

type FilterOption<T> = { value: T; label: string }

const ARCHIVED: FilterOption<ArchivedFilter>[] = [
	{ value: 'active', label: 'Pouze aktivní' },
	{ value: 'archived', label: 'Pouze archivované' },
	{ value: 'all', label: 'Všechny' },
]

const INVENTURA: FilterOption<CheckedFilter>[] = [
	{ value: 'checked', label: 'Pouze označené' },
	{ value: 'unchecked', label: 'Pouze neoznačené' },
	{ value: 'all', label: 'Všechny' },
]

// Both words, because kids' gear is tagged "Dívčí" and "Klučičí"
const GENDER: FilterOption<GenderFilter>[] = [
	{ value: 'all', label: 'Všechna' },
	{ value: 'FEMALE', label: 'Dámské a dívčí' },
	{ value: 'MALE', label: 'Pánské a klučičí' },
	{ value: 'UNISEX', label: 'Unisex' },
]

const KIDS: FilterOption<PropertyFilter>[] = [
	{ value: 'all', label: 'Všechny' },
	{ value: 'only', label: 'Pouze dětské' },
	{ value: 'without', label: 'Bez dětských' },
]

const OLD: FilterOption<PropertyFilter>[] = [
	{ value: 'all', label: 'Všechny' },
	{ value: 'only', label: 'Pouze starší' },
	{ value: 'without', label: 'Bez starších' },
]

const VIP: FilterOption<PropertyFilter>[] = [
	{ value: 'all', label: 'Všechny' },
	{ value: 'only', label: 'Pouze VIP' },
	{ value: 'without', label: 'Bez VIP' },
]

type EquipmentFilterButtonProps = {
	/** A property filter that is missing isn't offered: the type doesn't have it. */
	filters: EquipmentFilters
	onFiltersChange: (filters: Partial<EquipmentFilters>) => void
	isInventura: boolean
}

/**
 * Table filters that aren't part of the everyday flow. Archived stock is hidden
 * by default — it stays in the database for its history, not to be scrolled
 * past — so this is how you go and look at it.
 */
export const EquipmentFilterButton = ({
	filters,
	onFiltersChange,
	isInventura,
}: EquipmentFilterButtonProps) => {
	const isMobile = useIsMobile()
	return (
		<Popover>
			<PopoverTrigger render={<Button size={isMobile ? 'icon-lg' : 'lg'} aria-label="Filtry" />}>
				<ListFilterIcon className="size-4" />
				{!isMobile && 'Filtry'}
			</PopoverTrigger>
			<PopoverContent align="start" className="p-3">
				<FilterSelect
					id="genderFilter"
					label="Pohlaví"
					options={GENDER}
					value={filters.genderFilter}
					onValueChange={(genderFilter) => onFiltersChange({ genderFilter })}
				/>
				{filters.kidsFilter && (
					<FilterSelect
						id="kidsFilter"
						label="Dětské"
						options={KIDS}
						value={filters.kidsFilter}
						onValueChange={(kidsFilter) => onFiltersChange({ kidsFilter })}
					/>
				)}
				{filters.oldFilter && (
					<FilterSelect
						id="oldFilter"
						label="Starší"
						options={OLD}
						value={filters.oldFilter}
						onValueChange={(oldFilter) => onFiltersChange({ oldFilter })}
					/>
				)}
				{filters.vipFilter && (
					<FilterSelect
						id="vipFilter"
						label="VIP"
						options={VIP}
						value={filters.vipFilter}
						onValueChange={(vipFilter) => onFiltersChange({ vipFilter })}
					/>
				)}
				<FilterSelect
					id="archivedFilter"
					label="Archiv"
					options={ARCHIVED}
					value={filters.archivedFilter}
					onValueChange={(archivedFilter) => onFiltersChange({ archivedFilter })}
				/>
				{isInventura && (
					<FilterSelect
						id="checkedFilter"
						label="Inventura"
						options={INVENTURA}
						value={filters.checkedFilter}
						onValueChange={(checkedFilter) => onFiltersChange({ checkedFilter })}
					/>
				)}
			</PopoverContent>
		</Popover>
	)
}

type FilterSelectProps<T extends string> = {
	id: string
	label: string
	options: FilterOption<T>[]
	value: T
	onValueChange: (value: T) => void
}

const FilterSelect = <T extends string>({
	id,
	label,
	options,
	value,
	onValueChange,
}: FilterSelectProps<T>) => (
	<div className="flex items-center justify-between gap-4">
		<Label htmlFor={id}>{label}</Label>
		<Select
			id={id}
			items={options}
			value={value}
			// Base UI widens the value to `string | null`; this Select is never cleared.
			onValueChange={(next) => {
				if (next !== null) onValueChange(next as T)
			}}
		>
			<SelectTrigger className="w-50" size="sm">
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
	</div>
)
