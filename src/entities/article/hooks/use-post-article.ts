import {postArticle} from "@/entities/article"
import {QUERY_KEYS} from "@/shared/сonstants/tanstack.constants"
import {useMutation, useQueryClient} from "@tanstack/react-query"
import toast from "react-hot-toast"

export const usePostArticle = () => {
	const queryClient = useQueryClient()
	return useMutation({
		mutationFn: postArticle,
		onSuccess: () => {
			queryClient.invalidateQueries({queryKey: [QUERY_KEYS.ARTICLE]})
		},
		onError: (e: Error) => {
			toast.error(`Помилка на стороні сервера: ${e.message}`)
		},
	})
}
