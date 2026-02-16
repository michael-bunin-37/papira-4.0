"use client"

import {
	createQueryClientIdbPersister,
	getQueryClient,
	shouldDehydrateQuery,
} from "@/shared/helpers/tanstack.helpers"
import {PersistQueryClientProvider} from "@tanstack/react-query-persist-client"

import {useMemo, useState} from "react"
import {
	QUERY_CLIENT_IDB_PERISISTER_BUSTER,
	QUERY_CLIENT_IDB_PERISISTER_MAX_AGE,
} from "@/shared/сonstants/tanstack.constants"

export const QueryClientProvider = ({children}: {children: React.ReactNode}) => {
	const [queryClient] = useState(getQueryClient())
	const persister = useMemo(() => createQueryClientIdbPersister(), [])

	return (
		<PersistQueryClientProvider
			client={queryClient}
			persistOptions={{
				persister,
				buster: QUERY_CLIENT_IDB_PERISISTER_BUSTER,
				dehydrateOptions: {
					shouldDehydrateQuery,
				},
				maxAge: QUERY_CLIENT_IDB_PERISISTER_MAX_AGE,
			}}>
			{children}
		</PersistQueryClientProvider>
	)
}
