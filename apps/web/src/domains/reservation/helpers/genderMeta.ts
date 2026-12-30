import { Gender } from '@ski-blazek/db/browser'

export const GENDER_LABELS: Record<Gender, string> = {
	FEMALE: 'Žena',
	MALE: 'Muž',
}

export const GENDER_OPTIONS = [
	{ value: Gender.FEMALE, label: GENDER_LABELS.FEMALE },
	{ value: Gender.MALE, label: GENDER_LABELS.MALE },
]
