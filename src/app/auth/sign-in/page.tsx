"use client"

import {AuthSignIn} from "@/features/auth/auth-sign-in"
import {useSession} from "@/entities/session"
import Link from "next/link"
import {useRouter} from "next/navigation"
import {useEffect} from "react"
import {LayoutHeader} from "@/widgets/layout/layout-header"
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
					<p className="font-semibold text-md">Вхід в профіль</p>
					<p className="text-sm leading-[1.5] text-gray-700">
						Раді вас бачити! Увійдіть в свій профіль <br />І продовжуйте свою подорож!
					</p>
				</div>

				<div className="space-y-6">
					<AuthSignIn />
					<p className="text-sm text-gray-700 text-center">
						Ще не створили аккаунт?
						<Link
							className="text-primary-600 underline hover:underline ml-2"
							href="/auth/sign-up">
							Реєстрація
						</Link>
					</p>
				</div>

				<p className="text-xs text-gray-500 text-center">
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
