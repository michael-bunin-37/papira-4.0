import {cn} from "@/shared/helpers/common.helpers"
import Link from "next/link"

type LayoutHeaderNavItemProps = {
	className?: string
	href: string
	label: string
	Slots?: {
		Icon?: React.ReactNode
	}
}

function LayoutHeaderNavItem({className, href, label, Slots}: LayoutHeaderNavItemProps) {
	const {Icon} = Slots ?? {}
	return (
		<Link
			href={href}
			className={cn(
				"text-xs flex items-center gap-x-3 uppercase font-semibold transition-all hover:text-primary-700",
				className,
			)}>
			{Icon}
			{label}
		</Link>
	)
}

export {LayoutHeaderNavItem}
