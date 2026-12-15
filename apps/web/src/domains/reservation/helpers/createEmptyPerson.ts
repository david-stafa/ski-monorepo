import { createEmptyEquipment, type ReservationInput } from '@ski-blazek/api/schemas'
import type { ReservationPerson } from './stepUnits'

/** The bits of an existing person worth copying into a new reservation. */
export type PrefillPerson = Pick<
	ReservationPerson,
	'name' | 'age' | 'weight' | 'height' | 'gender' | 'level'
>

// age, weight and height start empty so staff don't have to delete a 0 first.
// The API still requires numbers; the form parses with `reservationInputSchema`
// on submit, which narrows these back.
export type PersonFormValues = Omit<
	ReservationInput['people'][number],
	'age' | 'weight' | 'height'
> & {
	age: number | null
	weight: number | null
	height: number | null
}

export const createEmptyPerson = (): PersonFormValues => ({
	name: '',
	age: null,
	weight: null,
	height: null,
	gender: 'MALE',
	backProtection: false,
	bootCover: false,
	goggles: null,
	poles: null,
	skiCover: false,
	equipment: createEmptyEquipment(),
	level: null,
	note: null,
})

export const createPrefilledPeople = (people: PrefillPerson[]): PersonFormValues[] => {
	return people.map((person) => {
		return {
			...createEmptyPerson(),
			name: person.name,
			age: person.age,
			weight: person.weight,
			height: person.height,
			gender: person.gender,
			level: person.level,
		}
	})
}
