import {getArticleList, GetArticleListParams, GetArticleListResponse} from "@/entities/article"
import {QUERY_KEYS} from "@/shared/сonstants/tanstack.constants"
import {useQuery, UseQueryOptions} from "@tanstack/react-query"

const getArticleListQueryKey = (params: GetArticleListParams) => [QUERY_KEYS.ARTICLE, params]

export const useGetArticleList = (
	params: GetArticleListParams,
	options?: Partial<UseQueryOptions<GetArticleListResponse>>,
) => {
	return useQuery({
		queryKey: getArticleListQueryKey(params),
		queryFn: () => getArticleList(params),
		...options,
	})
}
