import {companyApi} from "@/entities/company/api"

export const deleteCompany = (id: string) =>
	companyApi.delete(id).text()
