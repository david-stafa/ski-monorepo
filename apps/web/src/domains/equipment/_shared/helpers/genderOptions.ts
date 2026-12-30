import type { Gender } from '@ski-blazek/db/browser'
import type { SelectFieldOption } from '~/components/form/SharedFormFields'

/**
 * The same words as `GenderBadge`, for grown-ups' and for kids' gear.
 *
 * Only the two real values. "Unisex" is the absence of one, so it is the
 * `SelectField` none-option (`noneLabel="Unisex"`) rather than an entry here —
 * that keeps the form value `null`, which is what the column stores.
 */
export const adultGenderOptions: SelectFieldOption<Gender>[] = [
	{ value: 'MALE', label: 'Pánské' },
	{ value: 'FEMALE', label: 'Dámské' },
]

export const kidsGenderOptions: SelectFieldOption<Gender>[] = [
	{ value: 'MALE', label: 'Klučičí' },
	{ value: 'FEMALE', label: 'Dívčí' },
]
