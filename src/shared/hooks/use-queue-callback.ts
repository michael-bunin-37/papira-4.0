import {useCallback} from "react"
import {queueCallback} from "@/shared/helpers/queue-callback"

export const useQueueCallback = (...args: Parameters<typeof queueCallback>) => {
	return useCallback(queueCallback(...args), args)
}
