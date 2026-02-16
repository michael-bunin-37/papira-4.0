import {postTag} from "@/entities/tag"
import {QUERY_KEYS} from "@/shared/сonstants/tanstack.constants"
import {useMutation, useQueryClient} from "@tanstack/react-query"

export const useCreateTag = () => {
	const queryClient = useQueryClient()

	return useMutation({
		mutationFn: postTag,
		onSuccess: () => {
			queryClient.invalidateQueries({queryKey: [QUERY_KEYS.TAG]})
		},
	})
}
