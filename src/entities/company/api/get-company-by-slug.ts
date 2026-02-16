import {TCompany} from "@/entities/company/model"
import {companyApi} from "@/entities/company/api"

export type GetCompanyBySlugResponse = TCompany

export const getCompanyBySlug = (slug: string, requestInit?: RequestInit) =>
	companyApi
		.get(`?slug=${slug}`, {
			...requestInit,
		})
		.json<GetCompanyBySlugResponse[]>()
		.then((res) => res[0])
