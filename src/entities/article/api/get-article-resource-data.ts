import {articleApi} from "./article-api"

export type GetArticleResourceDataParams = {
	id: string
}

export type GetArticleResourceDataResponse = string

export const getArticleResourceData = async (
	params: GetArticleResourceDataParams,
	requestInit?: RequestInit,
) => articleApi.get(`resource/data/${params.id}`, requestInit).text()
