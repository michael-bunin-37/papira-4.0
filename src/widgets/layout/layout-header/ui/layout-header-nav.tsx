import {cn} from "@/shared/helpers/common.helpers"
import {LayoutHeaderNavItem} from "./layout-header-nav-item"
import {IoSearch, IoSearchOutline} from "react-icons/io5"

type LayoutHeaderNavProps = {
	className?: string
}

function LayoutHeaderNav({className}: LayoutHeaderNavProps) {
	return (
		<div className={cn("flex items-center gap-x-6", className)}>
			<LayoutHeaderNavItem
				href="/"
				label="Головна"
			/>

			{/* <LayoutHeaderNavItem
				href="/articles"
				label="ПРАВОВЛАСНИКАМ"
			/> */}

			<LayoutHeaderNavItem
				href="/search"
				label="Пошук"
				Slots={{
					Icon: <IoSearchOutline size={16} />,
				}}
			/>
		</div>
	)
}

export {LayoutHeaderNav}
