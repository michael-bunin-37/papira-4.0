import {articleApi} from "./article-api"
import {PostArticleParams} from "./post-article"

export type PatchArticleParams = Partial<
	Omit<PostArticleParams, "id" | "createdAt" | "companyId" | "data" | "poster"> & {
		posterId?: string
		posterPath?: string
	}
>

export const patchArticle = (id: string, data: PatchArticleParams) =>
	articleApi.patch(id, {json: data}).text()
