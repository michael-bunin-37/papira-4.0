import {putArticleResource, PutArticleResourceParams} from "@/entities/article"
import {useMutation} from "@tanstack/react-query"

export const usePutArticleResource = () => {
	return useMutation<string, Error, PutArticleResourceParams>({
		mutationFn: (params) => putArticleResource(params),
	})
}
