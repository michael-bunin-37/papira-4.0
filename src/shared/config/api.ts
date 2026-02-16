import kyUniversal from "ky"
import {CORE_API_URL} from "@/shared/сonstants/api.constants"
import {supabaseClient} from "@/shared/config/supabase"

export const api = kyUniversal.extend({
	hooks: {
		beforeRequest: [
			async (request: Request) => {
				if (typeof window !== "undefined") {
					const {data} = await supabaseClient?.auth?.getSession()
					if (data.session) {
						request.headers.set("Authorization", `Bearer ${data.session.access_token}`)
					}
				}
			},
		],
		afterResponse: [
			async (req: Request, opt: RequestInit, res: Response) => {
				if (!res.ok) {
					try {
						const json = (await res.json()) as {error: string}
						throw new Error(json.error)
					} catch (error: any) {
						try {
							const text = await res.text()
							throw new Error(text)
						} catch (error) {
							throw new Error("Unknown error")
						}
					}
				}
			},
		],
	},
	retry: {
		limit: 1,
		methods: ["get", "put", "patch", "head", "delete", "post", "options", "trace"],
		statusCodes: [
			400, 401, 402, 403, 408, 413, 429, 499, 500, 501, 502, 503, 504, 511, 520, 522, 524,
		],
		backoffLimit: 30_000,
	},
	timeout: 30_000,
})
