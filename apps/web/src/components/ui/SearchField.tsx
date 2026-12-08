import { Input } from '@ski-blazek/ui/components/input'
import { cn } from '@ski-blazek/ui/lib/utils'
import { useEffect, useRef, useState } from 'react'

type SearchFieldProps = {
	placeholder?: string
	onSearch: (value: string) => void
	searchValue?: string
	className?: string
}

export const SearchField = ({
	placeholder = 'Hledat...',
	onSearch,
	searchValue,
	className,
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
		<Input
			className={cn('h-10 xl:max-w-2xs', className)}
			type="text"
			placeholder={placeholder}
			value={value}
			onChange={(e) => handleChange(e.target.value)}
		/>
	)
}
