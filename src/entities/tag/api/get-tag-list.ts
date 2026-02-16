import {tagApi} from "./tag-api"

export type GetTagListParams = {
	page?: number
	pageSize?: number
}

export type GetTagListResponse = string[]

export const getTagList = ({page = 1, pageSize = 200}: GetTagListParams) => {
	return tagApi
		.get(``, {
			searchParams: Object.entries({page, pageSize}),
		})
		.json<GetTagListResponse>()
		.catch((error: Error) => {
			console.error("Помилка getTagList:", error)
			throw error
		})
}
