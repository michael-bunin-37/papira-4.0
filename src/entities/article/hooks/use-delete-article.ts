import {deleteArticle} from "@/entities/article"
import {QUERY_KEYS} from "@/shared/сonstants/tanstack.constants"
import {useMutation, useQueryClient} from "@tanstack/react-query"

export const useDeleteArticle = () => {
	const queryClient = useQueryClient()

	return useMutation({
		mutationFn: deleteArticle,
		onSuccess: (_, id) => {
			queryClient.invalidateQueries({queryKey: [QUERY_KEYS.ARTICLE]})
		},
	})
}
