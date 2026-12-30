import { type GetSnowboardBootInput, getSnowboardBootInputSchema } from '@ski-blazek/api/schemas'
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
import { equipmentSearchSchema } from '~/domains/equipment/_shared/helpers/equipmentSearchSchema'
import {
	SORT_BY_ARTICLE_NUMBER,
	SORT_BY_BRAND,
	SORT_BY_LENGTH,
	SORT_BY_MODEL,
} from '~/domains/equipment/_shared/helpers/equipmentSort'
import { useFilters } from '~/hooks/useFilter'
import { trpc } from '~/lib/trpc'

export const Route = createFileRoute('/_authenticated/equipment/snowboard-boot')({
	validateSearch: equipmentSearchSchema(getSnowboardBootInputSchema),
	loaderDeps: ({ search: { inventory: _inventory, ...listInput } }) => listInput,
	loader: async ({ context, deps }) => {
		return context.queryClient.ensureQueryData(
			context.trpc.equipment.snowboardBoot.list.queryOptions(deps)
		)
	},
	component: RouteComponent,
})

const SORT_COLUMNS: SortColumn<GetSnowboardBootInput['orderBy']>[] = [
	SORT_BY_ARTICLE_NUMBER,
	SORT_BY_BRAND,
	SORT_BY_MODEL,
	SORT_BY_LENGTH,
]

function RouteComponent() {
	const isMobile = useIsMobile()
	const { filters, setFilters } = useFilters(Route.id)
	const { inventory, ...listInput } = filters
	const isInventory = Boolean(inventory)

	const { data } = useSuspenseQuery(trpc.equipment.snowboardBoot.list.queryOptions(listInput))

	return (
		<div className="flex flex-col gap-4">
			<EquipmentHeader
				label={isMobile ? 'Snowb. boty' : 'Snowboardové boty'}
				type={EquipmentItemType.SNOWBOARD_BOOT}
				addButton={<AddEquipmentButton type={EquipmentItemType.SNOWBOARD_BOOT} />}
				sortColumns={SORT_COLUMNS}
				filters={filters}
				setFilters={setFilters}
			/>

			<EquipmentListPanel
				type={EquipmentItemType.SNOWBOARD_BOOT}
				filters={filters}
				setFilters={setFilters}
				totalCount={data.totalCount}
			>
				{isMobile ? (
					<CompactList>
						{data.snowboardBoots.map((row) => (
							<EquipmentCompactRow
								key={row.id}
								equipment={{ type: EquipmentItemType.SNOWBOARD_BOOT, row }}
								facts={`${row.length} mp`}
								isInventory={isInventory}
							/>
						))}
					</CompactList>
				) : (
					<Table>
						<EquipmentTableHeader
							type={EquipmentItemType.SNOWBOARD_BOOT}
							filters={filters}
							setFilters={setFilters}
						>
							<SortHead column="length" filters={filters} setFilters={setFilters}>
								Délka
							</SortHead>
						</EquipmentTableHeader>
						<TableBody>
							{data.snowboardBoots.map((row) => (
								<EquipmentTableRow
									key={row.id}
									equipment={{ type: EquipmentItemType.SNOWBOARD_BOOT, row }}
									isInventory={isInventory}
								>
									<TableCell>{row.length}</TableCell>
								</EquipmentTableRow>
							))}
						</TableBody>
					</Table>
				)}
			</EquipmentListPanel>
		</div>
	)
}
