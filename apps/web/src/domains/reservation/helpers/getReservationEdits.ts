import type { ReservationDetail } from '@ski-blazek/api/schemas'
import { EquipmentItemType } from '@ski-blazek/db/browser'
import { goggleLabel } from './goggleOptions'
import type { ReservationFormValues } from './initialValues'
import { LEVEL_LABELS } from './levelMeta'

type SavedPerson = ReservationDetail['people'][number]

export type OriginalValue = {
	value: unknown
	/** The value as staff read it, e.g. "70 kg". */
	text: string
	/** Name of the person who holds the original gear now, so it can't be put back. */
	takenBy?: string
}

export type ReservationEdits = {
	/** The saved value of every edited field, by form path (`people[0].weight`). */
	originals: Record<string, OriginalValue>
	/** Edited fields in the reservation's own card. */
	baseCount: number
	/** In the same order as the form's people. */
	people: { isNew: boolean; count: number }[]
	removedPeople: SavedPerson[]
	/** Everything saving would change; a new or removed person counts as one. */
	total: number
}

const EMPTY = 'prázdné'

// clearing a text field gives null or '' depending on the field; both are empty
const isSame = (a: unknown, b: unknown) => (a ?? '') === (b ?? '')

const plain = (value: string | number | null) => (value ? String(value) : EMPTY)
const withUnit = (value: number | null, unit: string) =>
	value === null ? EMPTY : `${value} ${unit}`
const yesNo = (value: boolean) => (value ? 'ano' : 'ne')

const personTexts = (person: SavedPerson) => ({
	name: plain(person.name),
	age: plain(person.age),
	weight: withUnit(person.weight, 'kg'),
	height: withUnit(person.height, 'cm'),
	gender: person.gender === 'FEMALE' ? 'Žena' : 'Muž',
	level: person.level ? LEVEL_LABELS[person.level] : EMPTY,
	poles: withUnit(person.poles, 'cm'),
	goggles: person.goggles ? goggleLabel(person.goggles) : 'Bez brýlí',
	skiCover: yesNo(person.skiCover),
	bootCover: yesNo(person.bootCover),
	backProtection: yesNo(person.backProtection),
	note: plain(person.note),
})

/** Compares the form with the reservation it was opened from. */
export const getReservationEdits = (
	saved: ReservationDetail,
	values: ReservationFormValues,
	gearLabel: (id: string) => string
): ReservationEdits => {
	const originals: ReservationEdits['originals'] = {}

	for (const key of ['name', 'phoneNumber', 'note'] as const) {
		if (isSame(saved[key], values[key])) continue
		originals[key] = { value: saved[key], text: plain(saved[key]) }
	}
	const baseCount = Object.keys(originals).length

	const people = values.people.map((person, i) => {
		// by id, never by position: removing a person shifts everyone after them
		const before = saved.people.find(({ id }) => id === person.id)
		if (!before) return { isNew: true, count: 0 }

		let count = 0
		const texts = personTexts(before)
		for (const key of Object.keys(texts) as (keyof typeof texts)[]) {
			if (isSame(before[key], person[key])) continue
			originals[`people[${i}].${key}`] = { value: before[key], text: texts[key] }
			count++
		}

		for (const slot of Object.values(EquipmentItemType)) {
			const itemId = before.equipment[slot]
			if (isSame(itemId, person.equipment[slot])) continue
			const holder = values.people.findIndex(
				(other) => itemId !== null && Object.values(other.equipment).includes(itemId)
			)
			originals[`people[${i}].equipment.${slot}`] = {
				value: itemId,
				text: itemId ? gearLabel(itemId) : EMPTY,
				takenBy: holder === -1 ? undefined : values.people[holder]?.name || `Osoba ${holder + 1}`,
			}
			count++
		}
		return { isNew: false, count }
	})

	const removedPeople = saved.people.filter(
		({ id }) => !values.people.some((person) => person.id === id)
	)
	const newPeople = people.filter(({ isNew }) => isNew).length

	return {
		originals,
		baseCount,
		people,
		removedPeople,
		total: Object.keys(originals).length + newPeople + removedPeople.length,
	}
}

/** A removed person as they were, minus gear someone else was given meanwhile. */
export const withoutTakenGear = (
	person: SavedPerson,
	people: ReservationFormValues['people']
): SavedPerson => {
	const taken = people.flatMap(({ equipment }) => Object.values(equipment))
	const equipment = { ...person.equipment }
	for (const slot of Object.values(EquipmentItemType)) {
		if (equipment[slot] && taken.includes(equipment[slot])) equipment[slot] = null
	}
	return { ...person, equipment }
}

/** 1 změna, 2–4 změny, 5+ změn. */
export const countChanges = (n: number) => `${n} ${n === 1 ? 'změna' : n < 5 ? 'změny' : 'změn'}`

/** Accusative, for "Máte …": 1 neuloženou změnu, 2–4 neuložené změny, 5+ neuložených změn. */
export const countUnsavedChanges = (n: number) =>
	`${n} ${n === 1 ? 'neuloženou změnu' : n < 5 ? 'neuložené změny' : 'neuložených změn'}`
