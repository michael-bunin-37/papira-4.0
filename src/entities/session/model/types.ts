import {Session, User, UserMetadata} from "@supabase/supabase-js"
import {TUser} from "@/entities/user/model"

export interface AppSession extends Session {
	user: User & {
		user_metadata: UserMetadata & Partial<TUser>
	}
	id_token?: string
}
