import {getCompanyBySlug, GetCompanyBySlugResponse} from "@/entities/company/api"
import {QUERY_KEYS} from "@/shared/сonstants/tanstack.constants"
import {
	queryOptions,
	useQuery,
	UseQueryOptions,
	useSuspenseQuery,
	UseSuspenseQueryOptions,
} from "@tanstack/react-query"

type Options = Partial<UseQueryOptions<GetCompanyBySlugResponse, Error>> & {
	requestInit?: RequestInit
}

export const getCompanyBySlugQueryKey = (slug: string) => [QUERY_KEYS.COMPANY, slug]
export const getCompanyBySlugQueryOptions = (slug: string, options?: Options) => {
	const {requestInit, ...restOptions} = options ?? {}
	return queryOptions({
		queryKey: getCompanyBySlugQueryKey(slug),
		queryFn: () => getCompanyBySlug(slug, requestInit),
		enabled: !!slug,
		...restOptions,
	})
}

export const useGetCompanyBySlug = (slug: string, options?: Options) => {
	return useQuery(getCompanyBySlugQueryOptions(slug, options))
}

export const useSuspenseGetCompanyBySlug = (slug: string, options?: Options) => {
	return useSuspenseQuery(
		getCompanyBySlugQueryOptions(slug, options) as UseSuspenseQueryOptions<
			GetCompanyBySlugResponse,
			Error
		>,
	)
}
