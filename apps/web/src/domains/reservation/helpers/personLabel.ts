/** Until someone is named they go by their position: "Osoba 1". */
export const personLabel = (name: string | null | undefined, index: number) =>
	name || `Osoba ${index + 1}`
