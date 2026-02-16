import {getTagList, GetTagListParams, GetTagListResponse} from "@/entities/tag"
import {QUERY_KEYS} from "@/shared/сonstants/tanstack.constants"
import {useQuery, UseQueryOptions} from "@tanstack/react-query"

const getTagListQueryKey = (params: GetTagListParams) => [QUERY_KEYS.TAG, params]

export const useGetTagList = (
	params: GetTagListParams,
	options?: Partial<UseQueryOptions<GetTagListResponse>>,
) => {
	return useQuery({
		queryKey: getTagListQueryKey(params),
		queryFn: () => getTagList(params),
		...options,
	})
}
