import {cn} from "@/shared/helpers/common.helpers"
import Link from "next/link"
import {usePathname} from "next/navigation"

type TagListItemProps = {
	className?: string
	href: string
	label: string
}

function TagListItem({className, href, label}: TagListItemProps) {
	const pathname = usePathname()
	const isActive = pathname === href
	return (
		<Link
			href={href}
			className={cn(
				"flex items-center gap-x-3 text-xs font-semibold uppercase transition-all hover:text-primary-700 after:h-2 after:w-px after:bg-gray-400",
				isActive && "text-primary-700",
				className,
			)}>
			{label}
		</Link>
	)
}

export {TagListItem}
