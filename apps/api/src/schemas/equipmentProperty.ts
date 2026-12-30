import { z } from 'zod'

/*
    List filters for what a piece of equipment is. Each list schema takes the
    ones its type has a column for.
 */

/** `UNISEX` is the equipment with no gender set, which the database keeps as null. */
export const genderFilterSchema = z.enum(['all', 'MALE', 'FEMALE', 'UNISEX']).default('all')
export type GenderFilter = z.infer<typeof genderFilterSchema>

/** For a yes/no property: older, VIP, kids, BOA, built-in goggles. */
export const propertyFilterSchema = z.enum(['all', 'only', 'without']).default('all')
export type PropertyFilter = z.infer<typeof propertyFilterSchema>
