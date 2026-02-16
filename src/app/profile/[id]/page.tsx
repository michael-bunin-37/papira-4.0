"use client"

import {Tabs, TabsContent, TabsList, TabsTrigger} from "@/shared/ui/tabs"
import {useState} from "react"
import {LayoutHeader} from "@/widgets/layout/layout-header"
import {LayoutFooter} from "@/widgets/layout/layout-footer"
import {ProfilePageUserInfo} from "@/widgets/profile-page/profile-page-user-info"
import {ProfilePageSettings} from "@/widgets/profile-page/profile-page-settings"
import {useSession} from "@/entities/session"

export default function ProfilePage() {
	const session = useSession()
	const [tab, setTab] = useState<"settings">("settings")

	if (!session) return null
	return (
		<div className="min-h-screen flex flex-col">
			{/* Header */}
			<LayoutHeader />

			<div className="flex-grow max-w-7xl w-full mx-auto mt-12 px-6">
				<div className="grid grid-cols-12 max-lg:gap-y-12 md:gap-x-16 lg:gap-x-24">
					{/* Tabs  */}
					<div className="col-span-12 md:col-span-8 max-md:order-2">
						<Tabs
							className="w-full"
							value={tab}
							// @ts-ignore
							onValueChange={(value) => setTab(value)}>
							<TabsList>
								{/* <TabsTrigger value="subscriptions">Мої підписки</TabsTrigger> */}
								<TabsTrigger value="settings">Налаштування</TabsTrigger>
							</TabsList>

							{/* <div className="w-full h-px bg-gray-200 mt-6" /> */}

							{/* <TabsContent value="subscriptions">
								<ProfilePageSubscriptions className="mt-6" />
							</TabsContent> */}
							<TabsContent value="settings">
								<ProfilePageSettings className="mt-6" />
							</TabsContent>
						</Tabs>
					</div>

					{/* Sidecolumn */}
					<div className="col-span-12 md:col-span-4 max-md:order-1">
						<ProfilePageUserInfo />
					</div>
				</div>
			</div>

			{/* Footer */}
			<LayoutFooter className="mt-24" />
		</div>
	)
}
