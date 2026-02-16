import {
	queryOptions,
	useQuery,
	UseQueryOptions,
	useSuspenseQuery,
	UseSuspenseQueryOptions,
} from "@tanstack/react-query"
import {getCompany, GetCompanyResponse} from "@/entities/company/api"
import {QUERY_KEYS} from "@/shared/сonstants/tanstack.constants"
import {getQueryClient} from "@/shared/helpers/tanstack.helpers"

type Options = Partial<UseQueryOptions<GetCompanyResponse, Error>> & {
	requestInit?: RequestInit
}

export const getCompanyQueryKey = (companyId: string) => [QUERY_KEYS.COMPANY, companyId]
export const getCompanyQueryOptions = (companyId: string, options?: Options) => {
	const {requestInit, ...restOptions} = options ?? {}
	return queryOptions({
		queryKey: getCompanyQueryKey(companyId),
		queryFn: () => getCompany(companyId, requestInit),
		enabled: !!companyId,
		...restOptions,
	})
}

export const useGetCompany = (companyId: string, options?: Options) => {
	return useQuery(getCompanyQueryOptions(companyId, options))
}

export const useSuspenseGetCompany = (companyId: string, options?: Options) => {
	return useSuspenseQuery(
		getCompanyQueryOptions(companyId, options) as UseSuspenseQueryOptions<
			GetCompanyResponse,
			Error
		>,
	)
}
