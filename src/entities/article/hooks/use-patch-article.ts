import {patchArticle, PatchArticleParams} from "@/entities/article"
import {QUERY_KEYS} from "@/shared/сonstants/tanstack.constants"
import {useMutation, useQueryClient} from "@tanstack/react-query"
import {getArticleQueryKey} from "./use-get-article"

export const usePatchArticle = () => {
	const queryClient = useQueryClient()

	return useMutation({
		mutationFn: ({id, data}: {id: string; data: PatchArticleParams}) => patchArticle(id, data),
		onSuccess: (_, {id}) => {
			queryClient.invalidateQueries({queryKey: getArticleQueryKey({id})})
		},
	})
}
