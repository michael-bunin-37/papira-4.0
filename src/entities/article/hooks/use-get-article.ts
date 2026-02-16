import {getArticle, GetArticleParams, GetArticleResponse} from "@/entities/article"
import {QUERY_KEYS} from "@/shared/сonstants/tanstack.constants"
// import {getQueryClient} from "@/utils/helpers/tanstack-query.helpers"
import {
	QueryClient,
	queryOptions,
	useQuery,
	useQueryClient,
	UseQueryOptions,
	useSuspenseQuery,
	UseSuspenseQueryOptions,
} from "@tanstack/react-query"

type Options = Partial<UseQueryOptions<GetArticleResponse, Error>> & {
	requestInit?: RequestInit
}

export const getArticleQueryKey = (params: GetArticleParams) => [QUERY_KEYS.ARTICLE, params.id]

export const getArticleQueryOptions = (params: GetArticleParams, options?: Options) => {
	const {requestInit, ...restOptions} = options ?? {}
	return queryOptions({
		queryKey: getArticleQueryKey(params),
		queryFn: () => getArticle(params, requestInit),
		...restOptions,
	})
}

export const useGetArticle = (params: GetArticleParams, options?: Options) => {
	return useQuery(getArticleQueryOptions(params, options))
}

export const usePrefetchGetArticle = (params: GetArticleParams, options?: Options) => {
	// const queryClient = getQueryClient()
	// return queryClient.prefetchQuery(getArticleQueryOptions(params, options))
	throw new Error("usePrefetchGetArticle not implemented yet")
}

export const useSuspenseGetArticle = (params: GetArticleParams, options?: Options) => {
	return useSuspenseQuery(
		getArticleQueryOptions(params, options) as UseSuspenseQueryOptions<GetArticleResponse, Error>,
	)
}
