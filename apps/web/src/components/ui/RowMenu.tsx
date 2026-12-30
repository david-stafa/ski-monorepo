import { TableCell, TableHead } from '@ski-blazek/ui/components/table'
import { cn } from '@ski-blazek/ui/lib/utils'
import type { ReactNode } from 'react'

// The column stays in view when the table is wider than the screen. The other
// cells slide under it, so it needs a solid background (`before`) with the
// row's own colour on top (`after`). Both stop 1px short of the row's lines.
const stickyClass =
	'sticky right-0 z-10 w-12 before:absolute before:inset-x-0 before:inset-y-px before:-z-20 before:bg-background after:absolute after:inset-x-0 after:inset-y-px after:-z-10'

/** The title above the row menus. The "⋯" explains itself, so only screen
 * readers get the word. */
export const RowMenuHead = () => (
	<TableHead className={cn(stickyClass, 'after:bg-muted/50')}>
		<span className="sr-only">Akce</span>
	</TableHead>
)

/** The last cell of a row, with its "⋯" menu. Its height is the least a
 * row gets, so rows with and without a badge or tag match. Stacked flags still
 * make a row taller. */
export const RowMenuCell = ({ children }: { children: ReactNode }) => (
	<TableCell
		// inherits the row's colour, such as the one on hover, and passes it to `after`
		className={cn(stickyClass, 'h-14 bg-inherit py-0 text-right after:bg-inherit')}
		// the menu and its dialogs, not a click on the row
		onClick={(event) => event.stopPropagation()}
	>
		{children}
	</TableCell>
)
