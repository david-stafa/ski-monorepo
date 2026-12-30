import { type GetSkiBootInput, getSkiBootInputSchema } from '@ski-blazek/api/schemas'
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
	SORT_BY_LENGTH,
	SORT_BY_MODEL,
} from '~/domains/equipment/_shared/helpers/equipmentSort'
import { useFilters } from '~/hooks/useFilter'
import { trpc } from '~/lib/trpc'

export const Route = createFileRoute('/_authenticated/equipment/ski-boot')({
	validateSearch: equipmentSearchSchema(getSkiBootInputSchema),
	loaderDeps: ({ search: { inventory: _inventory, ...listInput } }) => listInput,
	loader: async ({ context, deps }) => {
		return context.queryClient.ensureQueryData(
			context.trpc.equipment.skiBoot.list.queryOptions(deps)
		)
	},
	component: RouteComponent,
})

const SORT_COLUMNS: SortColumn<GetSkiBootInput['orderBy']>[] = [
	SORT_BY_ARTICLE_NUMBER,
	SORT_BY_BRAND,
	SORT_BY_MODEL,
	SORT_BY_LENGTH,
	SORT_BY_COLOR,
]

function RouteComponent() {
	const isMobile = useIsMobile()
	const { filters, setFilters } = useFilters(Route.id)
	const { inventory, ...listInput } = filters
	const isInventory = Boolean(inventory)

	const { data } = useSuspenseQuery(trpc.equipment.skiBoot.list.queryOptions(listInput))

	return (
		<div className="flex flex-col gap-4">
			<EquipmentHeader
				label={isMobile ? 'Lyžáky' : 'Lyžařské boty'}
				type={EquipmentItemType.SKI_BOOT}
				addButton={<AddEquipmentButton type={EquipmentItemType.SKI_BOOT} />}
				sortColumns={SORT_COLUMNS}
				filters={filters}
				setFilters={setFilters}
			/>

			<EquipmentListPanel
				type={EquipmentItemType.SKI_BOOT}
				filters={filters}
				setFilters={setFilters}
				totalCount={data.totalCount}
			>
				{isMobile ? (
					<CompactList>
						{data.skiBoots.map((row) => (
							<EquipmentCompactRow
								key={row.id}
								equipment={{ type: EquipmentItemType.SKI_BOOT, row }}
								facts={[`${row.length} mp`, row.color && colorLabel(row.color)]
									.filter(Boolean)
									.join(' · ')}
								isInventory={isInventory}
							/>
						))}
					</CompactList>
				) : (
					<Table>
						<EquipmentTableHeader
							type={EquipmentItemType.SKI_BOOT}
							filters={filters}
							setFilters={setFilters}
						>
							<SortHead column="length" filters={filters} setFilters={setFilters}>
								Délka
							</SortHead>
							<SortHead column="color" filters={filters} setFilters={setFilters}>
								Barva
							</SortHead>
						</EquipmentTableHeader>
						<TableBody>
							{data.skiBoots.map((row) => (
								<EquipmentTableRow
									key={row.id}
									equipment={{ type: EquipmentItemType.SKI_BOOT, row }}
									isInventory={isInventory}
								>
									<TableCell>{row.length}</TableCell>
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
