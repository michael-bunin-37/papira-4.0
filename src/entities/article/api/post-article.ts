import {TArticle} from "@/entities/article"
import {api} from "@/shared/config/api"
import {CORE_API_URL} from "@/shared/сonstants/api.constants"

export type PostArticleParams = {
	id: string
	posterPath: string
	title: string
	tags: string[]
	hashTags: string[]
	contentPreview: string
	companyId: string
	isPaid: boolean
	isPinned: boolean
}

export type PostArticleResponse = TArticle
export const postArticle = ({id, ...data}: PostArticleParams) => {
	return api
		.post(`${CORE_API_URL}/v3/api/article/${id}`, {json: data, timeout: 180_000})
		.json<PostArticleResponse>()
		.catch((err) => {
			throw new Error(err)
		})
}
