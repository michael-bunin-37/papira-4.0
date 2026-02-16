import {cn} from "@/shared/helpers/common.helpers"
import {ArticleList, ArticleListProps} from "@/features/article/article-list"
import Link from "next/link"
import {IoChevronForward} from "react-icons/io5"

type ArticleListSectionProps = {
	title: string
	href: string
	className?: string

	slotProps: {
		titleProps?: Partial<React.HTMLAttributes<HTMLHeadingElement>>
		hrefProps?: Partial<React.HTMLAttributes<HTMLAnchorElement>>
		articleListProps: ArticleListProps
	}
}

function ArticleListSection({title, href, slotProps, className}: ArticleListSectionProps) {
	const {titleProps, hrefProps, articleListProps} = slotProps || {}

	const renderLink = () => {
		return (
			<Link
				href={href}
				className={cn(
					"flex items-center gap-x-3 text-[12px] uppercase font-medium text-gray-500 hover:text-primary-700 transition-colors",
					hrefProps?.className,
				)}>
				Див. Більше
				<IoChevronForward
					size={14}
					className="mb-0.5"
				/>
			</Link>
		)
	}

	return (
		<div className={cn("space-y-12", className)}>
			<div className="flex items-center justify-between gap-x-3">
				<h2 className={cn("font-bold text-md text-gray-900 uppercase", titleProps?.className)}>
					{title}
				</h2>

				{renderLink()}
			</div>

			<ArticleList {...articleListProps} />

			{renderLink()}
		</div>
	)
}

export {ArticleListSection}
