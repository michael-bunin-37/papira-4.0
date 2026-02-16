import {z} from "zod"
import {
	FORM_CONTENT_PREVIEW_MAX_LENGTH,
	FORM_CONTENT_PREVIEW_MIN_LENGTH,
	FORM_TAGS_MIN_LENGTH,
	FORM_TITLE_MAX_LENGTH,
	FORM_TITLE_MIN_LENGTH,
} from "./constats"

export const formSchema = z.object({
	title: z
		.string()
		.min(FORM_TITLE_MIN_LENGTH, {
			message: `Мінімальна довжина заголовку ${FORM_TITLE_MIN_LENGTH} символів`,
		})
		.max(FORM_TITLE_MAX_LENGTH, {
			message: `Максимальна довжина заголовку ${FORM_TITLE_MAX_LENGTH} символів`,
		}),

	contentPreview: z
		.string()
		.min(FORM_CONTENT_PREVIEW_MIN_LENGTH, {
			message: `Мінімальна довжина короткого опису ${FORM_CONTENT_PREVIEW_MIN_LENGTH} символів`,
		})
		.max(FORM_CONTENT_PREVIEW_MAX_LENGTH, {
			message: `Максимальна довжина короткого опису ${FORM_CONTENT_PREVIEW_MAX_LENGTH} символів`,
		}),

	poster: z.union([z.instanceof(File), z.string()]).nullable(),
	tags: z
		.array(z.string())
		.min(FORM_TAGS_MIN_LENGTH, {message: `Мінімальна кількість тегів ${FORM_TAGS_MIN_LENGTH}`}),
	isPaid: z.boolean(),
})
