import {articleApi} from "./article-api"
export type GetArticleListSitemapResponse = string[]

export const getArticleListSitemap = async (): Promise<GetArticleListSitemapResponse> =>
	articleApi.get(`sitemap`).json()
