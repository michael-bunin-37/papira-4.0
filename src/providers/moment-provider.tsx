"use client"

import moment from "moment"
import "moment/locale/uk"

import {useEffect} from "react"

type Props = {
	children: React.ReactNode
}

function MomentProvider({children}: Props) {
	useEffect(() => {
		moment.locale("uk")
	}, [])

	return <>{children}</>
}

export {MomentProvider}
