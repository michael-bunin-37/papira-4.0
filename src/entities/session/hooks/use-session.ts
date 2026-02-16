import {useContext} from "react"
import {SessionContext} from "../model/context"
import {AppSession} from "../model"
import {Session} from "inspector/promises"

export const useSession = () => {
	const context = useContext(SessionContext)
	return context
}
