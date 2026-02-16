import {cn} from "@/shared/helpers/common.helpers"
import Link from "next/link"

type TagListItemProps = {
	className?: string
	href: string
	label: string
}

function TagListItem({className, href, label}: TagListItemProps) {
	return (
		<Link
			href={href}
			className={cn(
				"flex items-center gap-x-3 text-xs font-semibold uppercase transition-all hover:text-primary-700 after:h-2 after:w-px after:bg-gray-400",
				className,
			)}>
			{label}
		</Link>
	)
}

export {TagListItem}
