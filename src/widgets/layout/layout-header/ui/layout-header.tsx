"use client"

import {cn} from "@/shared/helpers/common.helpers"
import {LayoutLogo} from "@/widgets/layout/layout-logo"
import {LayoutHeaderNav} from "./layout-header-nav"
import {LayoutHeaderActions} from "./layout-header-actions"
import Link from "next/link"

type LayoutHeaderProps = {
	className?: string
}

function LayoutHeader({className}: LayoutHeaderProps) {
	return (
		<div className={cn("bg-white border-b border-gray-200 py-6", className)}>
			<div className="max-w-7xl px-6 mx-auto grid lg:grid-cols-3 items-center">
				<div className="justify-self-start max-lg:hidden">
					<LayoutHeaderNav />
				</div>
				<div className="justify-self-center flex justify-center">
					<Link href="/">
						<LayoutLogo />
					</Link>
				</div>
				<div className="justify-self-end max-lg:hidden">
					<LayoutHeaderActions />
				</div>
			</div>
		</div>
	)
}

export {LayoutHeader}
