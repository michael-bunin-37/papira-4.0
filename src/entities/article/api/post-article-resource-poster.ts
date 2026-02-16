import {getFormDataPayload} from "@/shared/helpers/formdata.helpers"
import {articleApi} from "./article-api"

export type PostArticleResourcePosterParams = {
	articleId: string
	file: File
}

export const postArticleResourcePoster = async ({
	articleId,
	file,
}: PostArticleResourcePosterParams) => {
	return articleApi.post(`${articleId}/resource/poster`, {
		body: getFormDataPayload({file}),
	})
}
