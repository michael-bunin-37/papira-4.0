import {getFormDataPayload} from "@/shared/helpers/formdata.helpers"
import {articleApi} from "./article-api"
import {api} from "@/shared/config/api"
import {CORE_API_URL} from "@/shared/сonstants/api.constants"

export type PutArticleResourceParams = {
	articleId: string
	resourcesId: string
	resourceType: "DATA" | "POSTER" | "RESOURCE"
	file: File
}

export const putArticleResource = async ({
	articleId,
	resourcesId,
	resourceType,
	file,
}: PutArticleResourceParams) => {
	return api
		.put(
			`${CORE_API_URL}/v3/api/article/${articleId}/resource/${resourcesId}?resourceType=${resourceType}`,
			{
				body: getFormDataPayload({file}),
				timeout: 180_000,
			},
		)
		.text()
}
