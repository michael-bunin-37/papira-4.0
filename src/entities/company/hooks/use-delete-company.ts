import {useMutation, useQueryClient} from "@tanstack/react-query"
import {deleteCompany} from "@/entities/company/api"
import {QUERY_KEYS} from "@/shared/сonstants/tanstack.constants"

export const useDeleteCompany = () => {
	const queryClient = useQueryClient()

	return useMutation({
		mutationFn: deleteCompany,
		onSuccess: () => {
			queryClient.invalidateQueries({
				queryKey: [QUERY_KEYS.COMPANY],
			})
		},
	})
}
