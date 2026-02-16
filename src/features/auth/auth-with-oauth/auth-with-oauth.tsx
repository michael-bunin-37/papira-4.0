import {cn} from "@/shared/helpers/common.helpers"
import React from "react"

import {AuthWithGoogle} from "./auth-with-google"

type Props = {
	className?: string
}

function AuthWithOauth({className}: Props) {
	return (
		<div className={cn("space-y-1", className)}>
			<AuthWithGoogle />
		</div>
	)
}

export {AuthWithOauth}
