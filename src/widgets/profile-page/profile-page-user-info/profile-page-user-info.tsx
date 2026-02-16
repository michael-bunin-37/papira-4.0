import {useSession} from "@/entities/session"
import {cn} from "@/shared/helpers/common.helpers"
import moment from "moment"
import Image from "next/image"
import React from "react"

type Props = {
	className?: string
}

function ProfilePageUserInfo({className}: Props) {
	const session = useSession()

	return (
		<div className={cn("md:space-y-6 max-md:flex max-md:items-start max-md:gap-x-6", className)}>
			<div className="relative bg-gray-200 w-16 h-16 rounded-full">
				{session?.user?.user_metadata?.photoUrl ? (
					<Image
						alt="avatar"
						height={128}
						width={128}
						crossOrigin="anonymous"
						src={session?.user?.user_metadata?.photoUrl || ""}
						className="absolute inset-0 w-full h-full rounded-full object-center object-cover"
					/>
				) : (
					<div className="absolute inset-0 w-full h-full rounded-full bg-gray-200/75 flex items-center justify-center">
						<p className="text-gray-950 text-lg uppercase">
							{session?.user?.user_metadata?.displayName?.slice(0, 1)}
						</p>
					</div>
				)}
			</div>

			<div className="space-y-3">
				<div className="spacy-y-1">
					<p className="text-md font-medium">{session?.user?.user_metadata?.displayName}</p>
					<p className="text-sm text-gray-700">
						Реєстрація: {moment(session?.user?.created_at).format("LL")}
					</p>
				</div>

				<div className="text-primary-600 text-sm">{session?.user?.email}</div>
			</div>
		</div>
	)
}

export {ProfilePageUserInfo}
