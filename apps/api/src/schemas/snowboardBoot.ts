import { Gender, type SnowboardBoot } from '@ski-blazek/db/browser'
import { z } from 'zod'
import { archivedFilterSchema } from './equipmentItem'
import { genderFilterSchema, propertyFilterSchema } from './equipmentProperty'
import { paginationSchema } from './pagination'
import { stockCheckFilterSchema } from './stockCheck'

/** create = the editable fields. Single home for validation rules. */
export const createSnowboardBootInputSchema = z.object({
	brand: z.string().min(2),
	model: z.string().min(2).nullable(),
	/** Mondopoint in half-size steps. See `createSkiBootInputSchema`. */
	length: z.number({ error: 'Vyberte délku' }).multipleOf(0.5).min(10),
	isBoa: z.boolean(),
	isKids: z.boolean(),
	gender: z.enum(Gender).nullable(),
}) satisfies z.ZodType<Omit<SnowboardBoot, 'id' | 'createdAt' | 'updatedAt' | 'equipmentItemId'>>
export type CreateSnowboardBootInput = z.infer<typeof createSnowboardBootInputSchema>

/** update = create + id */
export const updateSnowboardBootInputSchema = createSnowboardBootInputSchema.extend({
	id: z.string(),
})
export type UpdateSnowboardBootInput = z.infer<typeof updateSnowboardBootInputSchema>

/** list query (search / sort / pagination) */
export const getSnowboardBootInputSchema = paginationSchema
	.extend({
		search: z.string().optional(),
		orderBy: z
			.enum([
				'articleNumber',
				'length',
				'brand',
				'model',
				'isBoa',
				'gender',
				'isKids',
				'lastCheckedAt',
			])
			.default('articleNumber'),
		orderDirection: z.enum(['asc', 'desc']).default('asc'),
		genderFilter: genderFilterSchema,
		kidsFilter: propertyFilterSchema,
	})
	.extend(stockCheckFilterSchema.shape)
	.extend(archivedFilterSchema.shape)
export type GetSnowboardBootInput = z.infer<typeof getSnowboardBootInputSchema>
