import {api} from "@/shared/config/api"
import {CORE_API_URL} from "@/shared/сonstants/api.constants"

export const companyApi = api.extend(() => ({
	prefixUrl: `${CORE_API_URL}/v1/api/company`,
}))
