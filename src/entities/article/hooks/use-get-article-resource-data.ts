import {
	QueryKey,
	queryOptions,
	useQuery,
	UseQueryOptions,
	useSuspenseQuery,
	UseSuspenseQueryOptions,
} from "@tanstack/react-query"
import {
	getArticleResourceData,
	GetArticleResourceDataParams,
	GetArticleResourceDataResponse,
} from "@/entities/article"
import {QUERY_KEYS} from "@/shared/сonstants/tanstack.constants"

export const getArticleResourceDataQueryKey = (params: GetArticleResourceDataParams) => [
	QUERY_KEYS.ARTICLE_RESOURCE,
	params,
]

type Options = Partial<UseQueryOptions<GetArticleResourceDataResponse, Error>> & {
	requestInit?: RequestInit
}

export const getArticleResourceDataQueryOptions = (
	params: GetArticleResourceDataParams,
	options?: Options,
) => {
	return queryOptions({
		queryKey: getArticleResourceDataQueryKey(params),
		queryFn: () => getArticleResourceData(params, options?.requestInit),
		...options,
	})
}

export const useGetArticleResourceData = (
	params: GetArticleResourceDataParams,
	options?: Options,
) => {
	return useQuery(getArticleResourceDataQueryOptions(params, options))
}

export const useSuspenseGetArticleResourceData = (
	params: GetArticleResourceDataParams,
	options?: Options,
) => {
	return useSuspenseQuery(
		getArticleResourceDataQueryOptions(params, options) as UseSuspenseQueryOptions<
			GetArticleResourceDataResponse,
			Error
		>,
	)
}
