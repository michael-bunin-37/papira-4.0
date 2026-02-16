import React from "react"
import {SessionProvider} from "./session-provider"
import {QueryClientProvider} from "./query-client-provider"
import {MomentProvider} from "./moment-provider"
import {SnackbarProvider} from "./snackbar-provider"

type AppProviderProps = {
	children: React.ReactNode
}

function AppProvider({children}: AppProviderProps) {
	return (
		<SessionProvider>
			<QueryClientProvider>
				<MomentProvider>
					<SnackbarProvider />

					{children}
				</MomentProvider>
			</QueryClientProvider>
		</SessionProvider>
	)
}

export {AppProvider}
