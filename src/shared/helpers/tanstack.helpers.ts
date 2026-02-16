import {isServer, Query, QueryClient} from "@tanstack/react-query"
import {cache} from "react"
import {
	DEHYDRATE_QUERY_KEYS,
	QUERY_CLIENT_IDB_PERISISTER_KEY,
	QUERY_CLIENT_IDB_PERISISTER_THROTTLE_TIME,
	QUERY_GC_TIME,
	QUERY_STALE_TIME,
} from "@/shared/сonstants/tanstack.constants"
import {PersistedClient, AsyncStorage} from "@tanstack/query-persist-client-core"
import {get as idbGet, set as idbSet, del as idbDel} from "idb-keyval"
import {createAsyncStoragePersister} from "@tanstack/query-async-storage-persister"

function makeQueryClient() {
	return new QueryClient({
		defaultOptions: {
			queries: {
				refetchOnWindowFocus: false,
				gcTime: QUERY_GC_TIME,
				staleTime: QUERY_STALE_TIME,
				retry: 1,
			},
		},
	})
}

let browserQueryClient: QueryClient | undefined = undefined
export const getQueryClient = cache(() => {
	if (isServer) {
		return makeQueryClient()
	} else {
		if (!browserQueryClient) browserQueryClient = makeQueryClient()
		return browserQueryClient
	}
})

export const queryClientIdbStorage: AsyncStorage<string> = {
	getItem: async (key) => {
		const value = await idbGet(key)
		return value
	},
	setItem: async (key, value) => {
		await idbSet(key, value)
	},
	removeItem: async (key) => {
		await idbDel(key)
	},
}

export const createQueryClientIdbPersister = () => {
	return createAsyncStoragePersister({
		storage: queryClientIdbStorage,
		key: QUERY_CLIENT_IDB_PERISISTER_KEY,
		deserialize: (value: unknown) => value as unknown as PersistedClient,
		serialize: (client: PersistedClient) => client as unknown as string,
		throttleTime: QUERY_CLIENT_IDB_PERISISTER_THROTTLE_TIME,
	})
}

export const shouldDehydrateQuery = (query: Query) => {
	return (
		query.state.status === "success" &&
		Object.values(DEHYDRATE_QUERY_KEYS).includes(query.queryKey[0] as any)
	)
}
