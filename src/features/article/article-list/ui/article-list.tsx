"use client"

import {Article, GetArticleListParams} from "@/entities/article"
import {useGetArticleList} from "@/entities/article/hooks/use-get-article-list"
import {cn} from "@/shared/helpers/common.helpers"
import Link from "next/link"
import {IoChevronForward} from "react-icons/io5"

type ArticleListProps = {
	className?: string

	title: string
	linkHref: string

	slotProps?: {
		titleProps?: React.HTMLAttributes<HTMLHeadingElement>
		linkProps?: React.HTMLAttributes<HTMLAnchorElement>
	}

	params: GetArticleListParams
}

function ArticleList({className, title, linkHref, slotProps, params}: ArticleListProps) {
	const {titleProps, linkProps} = slotProps || {}

	const {data, isPending} = useGetArticleList(params)

	return (
		<div className={cn("space-y-12", className)}>
			<div className={cn("flex items-center justify-between")}>
				<h2 className={cn("font-bold text-md text-gray-900 uppercase", titleProps?.className)}>
					{title}
				</h2>
				<Link
					className={cn(
						" flex items-center gap-x-3 text-[12px] uppercase font-medium text-gray-500 hover:text-primary-700 transition-colors",
						linkProps?.className,
					)}
					href={linkHref}>
					Див. Більше
					<IoChevronForward
						size={14}
						className="mb-0.5"
					/>
				</Link>
			</div>

			<div className="space-y-6">
				{data?.data.map((article) => (
					<Article
						className="border-b border-gray-100 pb-6 last:border-none last:pb-0 flex-row"
						key={article.id}
						article={article}
						slotProps={{
							articlePosterProps: {
								className: "w-16 aspect-square",
							},
						}}
					/>
				))}
			</div>
		</div>
	)
}

export {ArticleList}
