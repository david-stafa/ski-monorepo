/*
    Single source of truth for equipment input schemas.
    Each `<type>.ts` file owns the get / create / update schemas + inferred
    types, shared by both the API procedures and the web forms (imported via
    `@ski-blazek/api/schemas`).
 */

// The status flow's step rules, so the web shows only the buttons the API allows.
export {
	canCancel,
	canEdit,
	canRemoveItem,
	nextStatus,
	previousStatus,
	STATUS_STEPS,
} from '../lib/statusFlow'
export { type ArchivedFilter, archivedFilterSchema } from './equipmentItem'
export {
	type GenderFilter,
	genderFilterSchema,
	type PropertyFilter,
	propertyFilterSchema,
} from './equipmentProperty'
export {
	type Fitting,
	type FittingWeek,
	fittingWeekSchema,
	type GetFittingsInput,
	getFittingsInputSchema,
} from './fitting'
export {
	type CreateHelmetInput,
	createHelmetInputSchema,
	type GetHelmetInput,
	getHelmetInputSchema,
	type UpdateHelmetInput,
	updateHelmetInputSchema,
} from './helmet'
export { type PaginationInput, paginationSchema } from './pagination'
export {
	createEmptyEquipment,
	type GetReservationsInput,
	getReservationsInputSchema,
	type PersonEquipment,
	personInputSchema,
	type ReservationDetail,
	type ReservationIdInput,
	type ReservationInput,
	type ReservationKindFilter,
	reservationDetailSchema,
	reservationIdInputSchema,
	reservationInputSchema,
	updateReservationInputSchema,
} from './reservation'
export { seasonPickupDate, seasonReturnDeadline, seasonStart } from './season'
export {
	type CreateSkiInput,
	createSkiInputSchema,
	type GetSkiInput,
	getSkiInputSchema,
	type UpdateSkiInput,
	updateSkiInputSchema,
} from './ski'
export {
	type CreateSkiBootInput,
	createSkiBootInputSchema,
	type GetSkiBootInput,
	getSkiBootInputSchema,
	type UpdateSkiBootInput,
	updateSkiBootInputSchema,
} from './skiBoot'
export {
	type CreateSnowboardInput,
	createSnowboardInputSchema,
	type GetSnowboardInput,
	getSnowboardInputSchema,
	type UpdateSnowboardInput,
	updateSnowboardInputSchema,
} from './snowboard'
export {
	type CreateSnowboardBootInput,
	createSnowboardBootInputSchema,
	type GetSnowboardBootInput,
	getSnowboardBootInputSchema,
	type UpdateSnowboardBootInput,
	updateSnowboardBootInputSchema,
} from './snowboardBoot'
export type { ReservationStepInput } from './statusStep'
export {
	type CheckedFilter,
	isChecked,
	type SetCheckedInput,
	type StockSweepInput,
	setCheckedInputSchema,
	stockCheckFilterSchema,
	stockSweepInputSchema,
} from './stockCheck'
