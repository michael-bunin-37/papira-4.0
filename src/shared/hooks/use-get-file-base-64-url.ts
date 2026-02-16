import {useQuery, UseQueryOptions} from "@tanstack/react-query"
import {getFileBase64Url} from "../helpers/file.helpers"
import {QUERY_KEYS} from "../сonstants/tanstack.constants"

export const getFileBase64UrlQueryKey = (url: string) => [QUERY_KEYS.FILE, url]
export const useGetFileBase64Url = (url: string, options: Partial<UseQueryOptions<string>>) => {
	return useQuery({
		queryKey: getFileBase64UrlQueryKey(url),
		queryFn: () => getFileBase64Url(url),
		...options,
	})
}
