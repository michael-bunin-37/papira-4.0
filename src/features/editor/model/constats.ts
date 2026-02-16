import {TFormSchema} from "./types"

export const FORM_CONTENT_PREVIEW_MAX_LENGTH = 356
export const FORM_CONTENT_PREVIEW_MIN_LENGTH = 56

export const FORM_TITLE_MAX_LENGTH = 128
export const FORM_TITLE_MIN_LENGTH = 24

export const FORM_TAGS_MIN_LENGTH = 1

export const formDefaultValues: TFormSchema = {
	title: "",
	poster: null,
	contentPreview: "",
	tags: [],
	isPaid: false,
}
