import {api} from "@/shared/config/api"
import {SEARCH_API_URL} from "@/shared/сonstants/api.constants"
import {TArticle} from "@/entities/article"

export type GetSearchArticleParams = {
	query: string
}

export type GetSearchArticleResponse = TArticle[]

export const getSearchArticle = (params: GetSearchArticleParams) =>
	api
		.get(`${SEARCH_API_URL}/article/title/archive?query=${params.query}`)
		.json<GetSearchArticleResponse>()
