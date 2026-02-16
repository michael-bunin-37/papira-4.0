import {getArticleList, GetArticleListParams, GetArticleListResponse} from "@/entities/article"
import {QUERY_KEYS} from "@/shared/сonstants/tanstack.constants"
import {
	InfiniteData,
	QueryKey,
	useInfiniteQuery,
	UseInfiniteQueryOptions,
} from "@tanstack/react-query"

const getArticleInfiniteListQueryKey = (params: Omit<GetArticleListParams, "page">) => [
	QUERY_KEYS.ARTICLE,
	params,
]

export type UseGetArticleInfiniteListParams = Omit<GetArticleListParams, "page">

export const useGetArticleInfiniteList = (
	params: UseGetArticleInfiniteListParams,
	options?: Partial<
		UseInfiniteQueryOptions<GetArticleListResponse, Error, InfiniteData<GetArticleListResponse>>
	>,
) => {
	return useInfiniteQuery({
		queryKey: getArticleInfiniteListQueryKey(params),
		queryFn: async ({pageParam}) => {
			try {
				return await getArticleList({...params, page: pageParam as number})
			} catch (error) {
				throw error
			}
		},
		getNextPageParam: (lastPage, allPages, lastPageParam) =>
			lastPage.cursorNext ? (lastPageParam as number) + 1 : undefined,
		initialPageParam: 1,
		...options,
	})
}
