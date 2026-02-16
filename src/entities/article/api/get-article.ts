import {articleApi} from "./article-api"
import {TArticle} from "@/entities/article"

export type GetArticleParams = {
	id: string
}

export type GetArticleResponse = TArticle

export const getArticle = (params: GetArticleParams, requestInit?: RequestInit) =>
	articleApi.get(`id?id=${params.id}`, requestInit).json<TArticle>()
