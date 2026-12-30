import { Button } from '@ski-blazek/ui/components/button'
import {
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuRadioGroup,
	DropdownMenuRadioItem,
	DropdownMenuTrigger,
} from '@ski-blazek/ui/components/dropdown-menu'
import { useTheme } from '@ski-blazek/ui/components/theme-provider'
import { Monitor, Moon, Sun } from 'lucide-react'

export function ModeToggle() {
	const { setTheme, theme } = useTheme()

	return (
		<DropdownMenu>
			<DropdownMenuTrigger render={<Button variant="secondary" size="icon" />}>
				<Sun className="h-[1.2rem] w-[1.2rem] scale-100 rotate-0 transition-all dark:scale-0 dark:-rotate-90" />
				<Moon className="absolute h-[1.2rem] w-[1.2rem] scale-0 rotate-90 transition-all dark:scale-100 dark:rotate-0" />
				<span className="sr-only">Přepnout motiv</span>
			</DropdownMenuTrigger>
			<DropdownMenuContent align="end">
				<DropdownMenuRadioGroup value={theme} onValueChange={setTheme}>
					<DropdownMenuRadioItem value="light" closeOnClick>
						<Sun className="size-4" />
						Světlý
					</DropdownMenuRadioItem>
					<DropdownMenuRadioItem value="dark" closeOnClick>
						<Moon className="size-4" />
						Tmavý
					</DropdownMenuRadioItem>
					<DropdownMenuRadioItem value="system" closeOnClick>
						<Monitor className="size-4" />
						Systémový
					</DropdownMenuRadioItem>
				</DropdownMenuRadioGroup>
			</DropdownMenuContent>
		</DropdownMenu>
	)
}
