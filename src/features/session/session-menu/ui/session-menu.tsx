"use client"

import {useSession, useSessionSignOut} from "@/entities/session"
import {Button} from "@/shared/ui/button"
import {
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuItem,
	DropdownMenuTrigger,
} from "@/shared/ui/dropdown-menu"
import {useQueryClient} from "@tanstack/react-query"
import Image from "next/image"
import Link from "next/link"
import {useRouter} from "next/navigation"
import React, {useState} from "react"
import {
	IoChevronDownOutline,
	IoCloseOutline,
	IoLogOutOutline,
	IoPersonCircle,
} from "react-icons/io5"

type SessionMenuProps = {
	className?: string
}

function SessionMenu({className}: SessionMenuProps) {
	const queryClient = useQueryClient()
	const {push} = useRouter()

	const session = useSession()
	const [open, setOpen] = useState(false)
	const {mutate: signOut} = useSessionSignOut()

	// Handlers
	const handleSignOut = () => {
		signOut()

		queryClient.removeQueries()
		queryClient.clear()

		push("/")
	}

	return (
		<DropdownMenu
			open={open}
			onOpenChange={(open) => setOpen(open)}>
			<DropdownMenuTrigger asChild>
				<Button
					variant={"outline"}
					className="rounded-full text-xs"
					size={"sm"}>
					{session?.user?.user_metadata?.photoUrl ? (
						<Image
							className="rounded-full size-5"
							src={session.user.user_metadata.photoUrl}
							alt=""
							width={24}
							height={24}
						/>
					) : (
						<IoPersonCircle
							className="text-gray-400"
							size={20}
						/>
					)}

					{!session ? "Мій профіль" : `${session.user.user_metadata.displayName}`}

					{open ? (
						<IoCloseOutline className="text-gray-500" />
					) : (
						<IoChevronDownOutline className="text-gray-500" />
					)}
				</Button>
			</DropdownMenuTrigger>

			<DropdownMenuContent
				className="min-w-48"
				align="end">
				{!session && (
					<React.Fragment>
						<Link href="/auth/sign-in">
							<DropdownMenuItem>Вхід</DropdownMenuItem>
						</Link>

						<Link href="/auth/sign-up">
							<DropdownMenuItem>Зареєструватися</DropdownMenuItem>
						</Link>
					</React.Fragment>
				)}

				{session && (
					<React.Fragment>
						<Link href={`/profile/${session.user.id}`}>
							<DropdownMenuItem>
								<IoPersonCircle />
								Мій профіль
							</DropdownMenuItem>
						</Link>
						<DropdownMenuItem onClick={handleSignOut}>
							<IoLogOutOutline />
							Вийти
						</DropdownMenuItem>
					</React.Fragment>
				)}
			</DropdownMenuContent>
		</DropdownMenu>
	)
}

export {SessionMenu}
