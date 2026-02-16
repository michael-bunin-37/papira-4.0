import {tagApi} from "./tag-api"

export type PostTagParams = {
	keyword: string
}

export const postTag = (params: PostTagParams) => tagApi.post(`${params.keyword}`).text()
