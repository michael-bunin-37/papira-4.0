import {useQuery, UseQueryOptions} from "@tanstack/react-query"
import {
	getSearchArticle,
	GetSearchArticleParams,
	GetSearchArticleResponse,
} from "@/entities/article"
import {QUERY_KEYS} from "@/shared/сonstants/tanstack.constants"

const getSearchArticleQueryKey = (params: GetSearchArticleParams) => [QUERY_KEYS.ARTICLE, params]
export const useGetSearchArticle = (
	params: GetSearchArticleParams,
	options?: Partial<UseQueryOptions<GetSearchArticleResponse, Error>>,
) => {
	return useQuery({
		queryKey: getSearchArticleQueryKey(params),
		queryFn: () => getSearchArticle(params),
		...options,
	})
}
