"use client"

import {insertUser, selectUser} from "@/entities/user"
import {AppSession, SessionContext} from "@/entities/session"
import {supabaseClient} from "@/shared/config/supabase"
import {produce} from "immer"
import React, {useEffect, useState} from "react"

type SessionProviderProps = {
	children: React.ReactNode
}

function SessionProvider({children}: SessionProviderProps) {
	const [session, setSession] = useState<AppSession | null>(null)

	const handleSessionChange = async (newSession: AppSession | null) => {
		if (newSession) {
			const profile = await selectUser({uid: newSession.user.id}).catch(() => null)

			const profileData = profile || {
				uid: newSession.user.id,
				displayName: (newSession.user.user_metadata.name ||
					newSession.user.email?.split("@")[0]) as string,
				photoUrl: (newSession.user.user_metadata.picture ||
					newSession.user.user_metadata.avatar_url) as string,
			}

			if (!profile) await insertUser(profileData).catch(() => null)
			setSession(
				produce(newSession, (draft) => {
					draft.user.user_metadata = profileData
				}),
			)
		} else {
			setSession(null)
		}
	}

	useEffect(() => {
		supabaseClient.auth.getSession().then(({data: {session}}) => {
			handleSessionChange(session)
		})

		const {
			data: {subscription},
		} = supabaseClient.auth.onAuthStateChange((_event, session) => {
			handleSessionChange(session)
		})

		return () => subscription.unsubscribe()
	}, [])

	return <SessionContext.Provider value={session}>{children}</SessionContext.Provider>
}

export {SessionProvider}
