import {TCompany} from "@/entities/company/model"
import {companyApi} from "@/entities/company/api"

export type GetCompanyResponse = TCompany

export const getCompany = (id: string, requestInit?: RequestInit) =>
	companyApi
		.get(id, {
			// next: {
			// 	revalidate: env.NODE_ENV === "development" ? 0 : PUBLISHER_MAX_AGE / 1000,
			// 	tags: [hash_sum(getPublisherQueryKey(id))],
			// },
			...requestInit,
		})
		.json<GetCompanyResponse>()
