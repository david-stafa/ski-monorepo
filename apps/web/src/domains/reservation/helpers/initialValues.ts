import {
	type ReservationInput,
	seasonPickupDate,
	seasonReturnDeadline,
} from '@ski-blazek/api/schemas'
import { addDays, endOfDay, startOfDay } from 'date-fns'
import {
	createEmptyPerson,
	createPrefilledPeople,
	type PersonFormValues,
	type PrefillPerson,
} from './createEmptyPerson'

export type ReservationFormValues = Omit<ReservationInput, 'people'> & {
	people: PersonFormValues[]
	/** Only on an edit: the version of the reservation these values came from. */
	updatedAt?: Date
}

export type InitialValuesProps = {
	name?: string
	phoneNumber?: string
	seasonal?: boolean
	people?: PrefillPerson[]
}

export const initialValues = ({
	name,
	phoneNumber,
	seasonal = false,
	people,
}: InitialValuesProps = {}): ReservationFormValues => {
	const today = startOfDay(new Date())
	const tomorrow = endOfDay(addDays(today, 1))

	return {
		name: name ?? '',
		phoneNumber: phoneNumber ?? '',
		startDate: seasonal ? seasonPickupDate(today) : today,
		endDate: seasonal ? seasonReturnDeadline(today) : tomorrow,
		seasonal,
		note: null,
		// nobody picked to carry over still leaves one blank person to fill in
		people: people?.length ? createPrefilledPeople(people) : [createEmptyPerson()],
	}
}
