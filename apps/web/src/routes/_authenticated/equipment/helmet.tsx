import { type GetHelmetInput, getHelmetInputSchema } from '@ski-blazek/api/schemas'
import { EquipmentItemType } from '@ski-blazek/db/browser'
import { Table, TableBody, TableCell } from '@ski-blazek/ui/components/table'
import { useIsMobile } from '@ski-blazek/ui/hooks/use-mobile'
import { useSuspenseQuery } from '@tanstack/react-query'
import { createFileRoute } from '@tanstack/react-router'
import { CompactList } from '~/components/ui/CompactRow'
import type { SortColumn } from '~/components/ui/SortField'
import { SortHead } from '~/components/ui/SortHead'
import { AddEquipmentButton } from '~/domains/equipment/_shared/components/AddEquipmentButton'
import { EquipmentCompactRow } from '~/domains/equipment/_shared/components/EquipmentCompactRow'
import { EquipmentHeader } from '~/domains/equipment/_shared/components/EquipmentHeader'
import { EquipmentListPanel } from '~/domains/equipment/_shared/components/EquipmentListPanel'
import { EquipmentTableHeader } from '~/domains/equipment/_shared/components/EquipmentTableHeader'
import { EquipmentTableRow } from '~/domains/equipment/_shared/components/EquipmentTableRow'
import { colorLabel } from '~/domains/equipment/_shared/helpers/colorOptions'
import { equipmentSearchSchema } from '~/domains/equipment/_shared/helpers/equipmentSearchSchema'
import {
	SORT_BY_ARTICLE_NUMBER,
	SORT_BY_BRAND,
	SORT_BY_COLOR,
	SORT_BY_MODEL,
} from '~/domains/equipment/_shared/helpers/equipmentSort'
import { formatCircumference, helmetSizeLabel } from '~/domains/equipment/helmet/helmetOptions'
import { useFilters } from '~/hooks/useFilter'
import { trpc } from '~/lib/trpc'

export const Route = createFileRoute('/_authenticated/equipment/helmet')({
	validateSearch: equipmentSearchSchema(getHelmetInputSchema),
	loaderDeps: ({ search: { inventory: _inventory, ...listInput } }) => listInput,
	loader: async ({ context, deps }) => {
		return context.queryClient.ensureQueryData(
			context.trpc.equipment.helmet.list.queryOptions(deps)
		)
	},
	component: RouteComponent,
})

const SORT_COLUMNS: SortColumn<GetHelmetInput['orderBy']>[] = [
	SORT_BY_ARTICLE_NUMBER,
	SORT_BY_BRAND,
	SORT_BY_MODEL,
	SORT_BY_COLOR,
	{ value: 'size', label: 'Velikost', asc: 'od nejmenší', desc: 'od největší' },
	{ value: 'circumferenceMin', label: 'Obvod', asc: 'od nejmenšího', desc: 'od největšího' },
]

function RouteComponent() {
	const isMobile = useIsMobile()
	const { filters, setFilters } = useFilters(Route.id)
	const { inventory, ...listInput } = filters
	const isInventory = Boolean(inventory)

	const { data } = useSuspenseQuery(trpc.equipment.helmet.list.queryOptions(listInput))

	return (
		<div className="flex flex-col gap-4">
			<EquipmentHeader
				label="Helmy"
				type={EquipmentItemType.HELMET}
				addButton={<AddEquipmentButton type={EquipmentItemType.HELMET} />}
				sortColumns={SORT_COLUMNS}
				filters={filters}
				setFilters={setFilters}
			/>

			<EquipmentListPanel
				type={EquipmentItemType.HELMET}
				filters={filters}
				setFilters={setFilters}
				totalCount={data.totalCount}
			>
				{isMobile ? (
					<CompactList>
						{data.helmets.map((row) => (
							<EquipmentCompactRow
								key={row.id}
								equipment={{ type: EquipmentItemType.HELMET, row }}
								facts={[
									row.size && helmetSizeLabel(row.size),
									row.circumferenceMin !== null &&
										formatCircumference(row.circumferenceMin, row.circumferenceMax),
									row.color && colorLabel(row.color),
								]
									.filter(Boolean)
									.join(' · ')}
								isInventory={isInventory}
							/>
						))}
					</CompactList>
				) : (
					<Table>
						<EquipmentTableHeader
							type={EquipmentItemType.HELMET}
							filters={filters}
							setFilters={setFilters}
						>
							<SortHead column="size" filters={filters} setFilters={setFilters}>
								Velikost
							</SortHead>
							<SortHead column="circumferenceMin" filters={filters} setFilters={setFilters}>
								Obvod
							</SortHead>
							<SortHead column="color" filters={filters} setFilters={setFilters}>
								Barva
							</SortHead>
						</EquipmentTableHeader>
						<TableBody>
							{data.helmets.map((row) => (
								<EquipmentTableRow
									key={row.id}
									equipment={{ type: EquipmentItemType.HELMET, row }}
									isInventory={isInventory}
								>
									<TableCell>{helmetSizeLabel(row.size)}</TableCell>
									<TableCell>
										{formatCircumference(row.circumferenceMin, row.circumferenceMax)}
									</TableCell>
									<TableCell>{colorLabel(row.color)}</TableCell>
								</EquipmentTableRow>
							))}
						</TableBody>
					</Table>
				)}
			</EquipmentListPanel>
		</div>
	)
}
