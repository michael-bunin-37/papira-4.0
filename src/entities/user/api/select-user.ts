import {TUser} from "@/entities/user/model"
import {supabaseClient} from "@/shared/config/supabase"

type Params = {
	uid: string
}

export const selectUser = async ({uid}: Params) =>
	supabaseClient
		.from("users")
		.select()
		.eq("uid", uid)
		.single()
		.then((res) => {
			if (res.error) throw new Error(res.error.message)
			return res.data as unknown as TUser | null
		})
