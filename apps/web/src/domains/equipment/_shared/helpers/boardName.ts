/**
 * Skis or a snowboard in one line, led by the length.
 *
 * @example
 * boardName({ length: 153, brand: 'Atomic', model: 'Cloud Q9' }) // '153 cm Atomic Cloud Q9'
 */
export const boardName = ({
	length,
	brand,
	model,
}: {
	length: number
	brand: string
	model: string | null
}) => [`${length} cm`, brand, model].filter(Boolean).join(' ')
