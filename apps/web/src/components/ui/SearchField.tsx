import { Input } from '@ski-blazek/ui/components/input'
import { SearchIcon } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'

type SearchFieldProps = {
	placeholder?: string
	onSearch: (value: string) => void
	searchValue?: string
}

export const SearchField = ({
	placeholder = 'Hledat...',
	onSearch,
	searchValue,
}: SearchFieldProps) => {
	const [value, setValue] = useState(searchValue ?? '')
	const timer = useRef<ReturnType<typeof setTimeout>>(undefined)
	const lastSearched = useRef(searchValue ?? '')

	const handleChange = (next: string) => {
		setValue(next)
		clearTimeout(timer.current)
		timer.current = setTimeout(() => {
			lastSearched.current = next
			onSearch(next)
		}, 300)
	}

	// Skipping our own searches keeps text typed while the URL catches up.
	useEffect(() => {
		const next = searchValue ?? ''
		if (next === lastSearched.current) return
		clearTimeout(timer.current)
		lastSearched.current = next
		setValue(next)
	}, [searchValue])

	// Unmount only: in the effect above it would also cancel typing when our own search lands.
	useEffect(() => () => clearTimeout(timer.current), [])

	return (
		<div className="relative min-w-0 flex-1 md:max-w-75">
			<SearchIcon
				className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground"
				aria-hidden="true"
			/>
			<Input
				className="pl-9"
				type="text"
				placeholder={placeholder}
				value={value}
				onChange={(e) => handleChange(e.target.value)}
			/>
		</div>
	)
}
