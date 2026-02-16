import {useMutation, useQueryClient} from "@tanstack/react-query"
import {PatchCompanyParams, patchCompany} from "@/entities/company/api"
import {QUERY_KEYS} from "@/shared/сonstants/tanstack.constants"

export const usePatchCompany = () => {
	const queryClient = useQueryClient()
	return useMutation({
		mutationFn: (params: PatchCompanyParams) => patchCompany(params),
		onSuccess(data, variables, context) {
			queryClient.invalidateQueries({queryKey: [QUERY_KEYS.COMPANY]})
		},
	})
}
