import {TCompany} from "@/entities/company/model"
import {companyApi} from "@/entities/company/api"

export type PatchCompanyParams = Partial<TCompany> & Pick<TCompany, "id">
export const patchCompany = ({id, ...params}: PatchCompanyParams) =>
	companyApi.patch(`${id}`, {json: params}).text()
