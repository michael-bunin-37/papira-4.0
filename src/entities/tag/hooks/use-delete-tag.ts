import {deleteTag} from "@/entities/tag"
import {QUERY_KEYS} from "@/shared/сonstants/tanstack.constants"
import {useMutation, useQueryClient} from "@tanstack/react-query"

export const useDeleteTag = () => {
	const queryClient = useQueryClient()

	return useMutation({
		mutationFn: deleteTag,
		onSuccess: () => {
			queryClient.invalidateQueries({queryKey: [QUERY_KEYS.TAG]})
		},
	})
}
