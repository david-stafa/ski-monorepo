import type {
	ArchivedFilter,
	CheckedFilter,
	GenderFilter,
	PropertyFilter,
} from '@ski-blazek/api/schemas'
import {
	Select,
	SelectContent,
	SelectGroup,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from '@ski-blazek/ui/components/select'
import type { ReactNode } from 'react'
import { FilterField, FilterPopover } from '~/components/ui/FilterPopover'
import { countEquipmentFilters, type EquipmentFilters } from '../helpers/equipmentFilters'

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

const BOA: FilterOption<PropertyFilter>[] = [
	{ value: 'all', label: 'Všechny' },
	{ value: 'only', label: 'Pouze s BOA' },
	{ value: 'without', label: 'Bez BOA' },
]

const GOGGLES: FilterOption<PropertyFilter>[] = [
	{ value: 'all', label: 'Všechny' },
	{ value: 'only', label: 'Pouze s brýlemi' },
	{ value: 'without', label: 'Bez brýlí' },
]

type EquipmentFilterButtonProps = {
	/** The `SortField`, first in the popup. */
	sortField: ReactNode
	/** A property filter that is missing isn't offered: the type doesn't have it. */
	filters: EquipmentFilters
	onFiltersChange: (filters: Partial<EquipmentFilters>) => void
	onClear: () => void
	isInventura: boolean
}

/**
 * Table filters that aren't part of the everyday flow. Archived stock is hidden
 * by default — it stays in the database for its history, not to be scrolled
 * past — so this is how you go and look at it.
 */
export const EquipmentFilterButton = ({
	sortField,
	filters,
	onFiltersChange,
	onClear,
	isInventura,
}: EquipmentFilterButtonProps) => (
	<FilterPopover activeCount={countEquipmentFilters(filters)} onClear={onClear}>
		{sortField}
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
		{filters.boaFilter && (
			<FilterSelect
				id="boaFilter"
				label="BOA"
				options={BOA}
				value={filters.boaFilter}
				onValueChange={(boaFilter) => onFiltersChange({ boaFilter })}
			/>
		)}
		{filters.gogglesFilter && (
			<FilterSelect
				id="gogglesFilter"
				label="Brýle"
				options={GOGGLES}
				value={filters.gogglesFilter}
				onValueChange={(gogglesFilter) => onFiltersChange({ gogglesFilter })}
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
	</FilterPopover>
)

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
	<FilterField label={label} htmlFor={id}>
		<Select
			id={id}
			items={options}
			value={value}
			// Base UI widens the value to `string | null`; this Select is never cleared.
			onValueChange={(next) => {
				if (next !== null) onValueChange(next as T)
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
