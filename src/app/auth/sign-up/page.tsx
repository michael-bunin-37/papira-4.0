"use client"

import {AuthSignUp} from "@/features/auth/auth-sign-up"
import {useSession} from "@/entities/session"
import {LayoutHeader} from "@/widgets/layout/layout-header"
import Link from "next/link"
import {useRouter} from "next/navigation"
import {useEffect} from "react"
import {LayoutFooter} from "@/widgets/layout/layout-footer"

export default function SignInPage() {
	const session = useSession()
	const {replace} = useRouter()

	useEffect(() => {
		if (session) replace("/")
	}, [session])

	return (
		<div className="min-h-screen flex flex-col">
			{/* Header */}
			<LayoutHeader />
			<div className="md:max-w-sm mx-auto max-md:px-12 mt-24 space-y-12">
				{/* Heading */}
				<div className="text-center space-y-1">
					<p className="font-semibold text-md">Реєстрація профілю</p>
					<p className="text-sm leading-[1.5] text-gray-700">
						Раді вас бачити! Створіть свій профіль <br />І продовжуйте свою подорож!
					</p>
				</div>

				<div className="space-y-6">
					<AuthSignUp />
					<p className="text-sm text-gray-700 text-center">
						Вже є аккаунт?
						<Link
							className="text-primary-600 underline hover:underline ml-2"
							href="/auth/sign-in">
							Вхід
						</Link>
					</p>
				</div>

				<p className="text-xs text-gray-700 text-center">
					Продовжуючи ви автоматично погоджуєтеся з нашою{" "}
					<Link
						className="text-gray-900 hover:underline font-semibold"
						href="/privacy-policy">
						політикою конфіденційності
					</Link>{" "}
					та{" "}
					<Link
						className="text-gray-900 hover:underline font-semibold"
						href="/offer">
						договором публічної оферти
					</Link>
				</p>
			</div>

			{/* Footer */}
			<LayoutFooter className="mt-24" />
		</div>
	)
}
