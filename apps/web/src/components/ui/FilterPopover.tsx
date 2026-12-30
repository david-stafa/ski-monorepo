import { Badge } from '@ski-blazek/ui/components/badge'
import { Button } from '@ski-blazek/ui/components/button'
import { Label } from '@ski-blazek/ui/components/label'
import {
	Popover,
	PopoverClose,
	PopoverContent,
	PopoverTrigger,
} from '@ski-blazek/ui/components/popover'
import { Separator } from '@ski-blazek/ui/components/separator'
import { useIsMobile } from '@ski-blazek/ui/hooks/use-mobile'
import { ListFilterIcon } from 'lucide-react'
import type { ReactNode } from 'react'

type FilterPopoverProps = {
	/** How many of the filters inside are on, shown on the button. */
	activeCount: number
	onClear: () => void
	/** One `FilterField` per filter. */
	children: ReactNode
}

/** The "Filtry" button of every list, and the popup it opens. */
export const FilterPopover = ({ activeCount, onClear, children }: FilterPopoverProps) => {
	const isMobile = useIsMobile()
	const isActive = activeCount > 0

	return (
		<Popover>
			<PopoverTrigger
				render={
					<Button
						variant="outline"
						size={isMobile && !isActive ? 'icon' : 'default'}
						// the invisible `after` makes the 36px button react to taps on 44px
						className="relative after:absolute after:-inset-1"
						aria-label={isActive ? `Filtry, zapnuté: ${activeCount}` : 'Filtry'}
					/>
				}
			>
				<ListFilterIcon />
				{!isMobile && 'Filtry'}
				{isActive && (
					<Badge variant="secondary" className="tabular-nums">
						{activeCount}
					</Badge>
				)}
			</PopoverTrigger>
			<PopoverContent align="start" className="w-80 max-w-[calc(100vw-1rem)] gap-2.5 p-3.5">
				{children}
				{isActive && (
					<>
						<Separator />
						{/* closes the popup too: the button would vanish from under the focus */}
						<PopoverClose
							render={<Button variant="ghost" className="-my-1 -ml-2 self-start" />}
							onClick={onClear}
						>
							Vymazat filtry
						</PopoverClose>
					</>
				)}
			</PopoverContent>
		</Popover>
	)
}

type FilterFieldProps = {
	label: string
	/** The id of the control inside. */
	htmlFor: string
	children: ReactNode
}

export const FilterField = ({ label, htmlFor, children }: FilterFieldProps) => (
	<div className="grid grid-cols-[4.5rem_1fr] items-center gap-3">
		<Label htmlFor={htmlFor}>{label}</Label>
		{children}
	</div>
)
