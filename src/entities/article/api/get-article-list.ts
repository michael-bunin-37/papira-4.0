import {TApiFilterOperator, TApiSortOrder} from "@/shared/types/api.types"
import {articleApi} from "./article-api"
import {TArticle} from "@/entities/article"

export type GetArticleListParams = {
	page: number
	pageSize: number
	sort: {
		sortBy: "views" | "likes" | "publishedAt"
		sortOrder: TApiSortOrder
	}
	filters: Array<{
		filterBy: "companyId" | "tags" | "isPaid" | "publishedAt"
		filterValue: string[]
		filterOperator: TApiFilterOperator
	}>
}

export type GetArticleListResponse = {
	data: TArticle[]
	cursorNext?: GetArticleListParams
	cursorPrev?: GetArticleListParams
	counter: number
}

export const getArticleList = (params: GetArticleListParams) => {
	return articleApi
		.post(`list`, {json: params})
		.json<GetArticleListResponse>()
		.catch((error: Error) => {
			console.error("Помилка getArticleList:", error)
			throw error
		})
}
