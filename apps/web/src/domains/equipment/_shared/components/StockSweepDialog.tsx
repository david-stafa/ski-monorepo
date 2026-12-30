import type { EquipmentItemType } from '@ski-blazek/db/browser'
import { useQuery } from '@tanstack/react-query'
import { ArchiveIcon } from 'lucide-react'
import { ConfirmDialog } from '~/components/ui/ConfirmDialog'
import { Panel } from '~/components/ui/Panel'
import { formatArticleNumber } from '~/domains/equipment/_shared/helpers/formatArticleNumber'
import { type Outputs, trpc } from '~/lib/trpc'
import { useArchiveUnchecked } from '../queries/equipmentQueries'
import { IdentityTag } from './badges/IdentityTag'

type SweepItem = Outputs['equipment']['equipmentItem']['previewStockSweep'][number]

/** The API sends each piece as one line that ends with its length, e.g.
 * "Atomic Bent 165", so skis and snowboards get theirs from there. */
const splitLength = (label: string) => {
	const lastSpace = label.lastIndexOf(' ')
	return { length: Number(label.slice(lastSpace + 1)), name: label.slice(0, lastSpace) }
}

/** The sweep's rows as staff look the gear up: skis and snowboards by length,
 * shortest first like in their list, the rest by number. */
const toRows = (items: SweepItem[], leadsWithLength: boolean) => {
	if (!leadsWithLength) {
		return items.map((item) => ({
			id: item.id,
			identity: formatArticleNumber(item),
			name: item.label,
		}))
	}

	return items
		.map((item) => ({ id: item.id, ...splitLength(item.label) }))
		.sort((a, b) => a.length - b.length)
		.map(({ id, length, name }) => ({ id, identity: `${length} cm`, name }))
}

type StockSweepDialogProps = {
	open: boolean
	onOpenChange: (open: boolean) => void
	type: EquipmentItemType
}

/**
 * The end of an inventura: everything of this type that never turned up gets
 * archived in one go.
 *
 * It previews first and it archives rather than deletes. Deleting refuses any
 * item with booking history — after a season that is most of the stock — while
 * archiving keeps the history, takes the item out of availability, and releases
 * its article number for the next one.
 */
export const StockSweepDialog = ({ open, onOpenChange, type }: StockSweepDialogProps) => {
	const archiveUnchecked = useArchiveUnchecked(type)

	const { data: items = [], isPending } = useQuery({
		...trpc.equipment.equipmentItem.previewStockSweep.queryOptions({ type }),
		enabled: open,
	})

	const leadsWithLength = type === 'SKI' || type === 'SNOWBOARD'
	const rows = toRows(items, leadsWithLength)

	return (
		<ConfirmDialog
			open={open}
			onOpenChange={onOpenChange}
			title={
				items.length > 0
					? `Archivovat ${items.length} nezkontrolovaných?`
					: 'Archivovat nezkontrolované?'
			}
			// Archiving releases the number, which matters only where it's on the gear
			description={`Jsou tu i kusy, které filtry v seznamu právě skrývají. Historie rezervací zůstane${leadsWithLength ? '' : ' a čísla se uvolní pro nové kusy'}. Jednotlivé kusy můžete kdykoli znovu aktivovat.`}
			confirmLabel={items.length > 0 ? `Archivovat ${items.length}` : 'Archivovat'}
			confirmIcon={<ArchiveIcon />}
			confirmDisabled={items.length === 0}
			onConfirm={() => archiveUnchecked.mutate({ type })}
		>
			{isPending ? (
				<p className="text-muted-foreground">Načítání…</p>
			) : rows.length === 0 ? (
				<p>Všechny kusy jsou zkontrolované, není co archivovat.</p>
			) : (
				<Panel className="bg-transparent">
					{/* The browser focuses a scrolling list; the panel would cut an outer outline */}
					<ul className="max-h-[min(18rem,40dvh)] divide-y overflow-y-auto rounded-xl outline-ring focus-visible:outline-2 focus-visible:-outline-offset-2">
						{rows.map((row) => (
							<li key={row.id} className="flex items-center gap-3 px-3.5 py-2">
								<span className="w-18 shrink-0 tabular-nums">
									<IdentityTag>{row.identity}</IdentityTag>
								</span>
								<span className="min-w-0 wrap-break-word">{row.name}</span>
							</li>
						))}
					</ul>
				</Panel>
			)}
		</ConfirmDialog>
	)
}
