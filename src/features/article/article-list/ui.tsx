"use client"

import {Article, ArticleProps, GetArticleListParams, TArticle} from "@/entities/article"
import {useGetArticleList} from "@/entities/article/hooks/use-get-article-list"
import {cn} from "@/shared/helpers/common.helpers"

export type ArticleListProps = {
	params: GetArticleListParams
	renderArticle: (article: TArticle, index: number) => React.ReactNode
	renderArticleSkeleton: (index: number) => React.ReactNode
} & React.HTMLAttributes<HTMLDivElement>

function ArticleList({renderArticle, renderArticleSkeleton, params, ...props}: ArticleListProps) {
	const {data, isPending} = useGetArticleList(params)

	return (
		<div
			className={cn(props.className)}
			{...props}>
			{data?.data.map((article, index) => renderArticle(article, index))}
			{isPending &&
				Array.from(new Array(params.pageSize)).map((_, index) => renderArticleSkeleton(index))}
		</div>
	)
}

export {ArticleList}

// ;<Link
// 	className={cn(
// 		"flex items-center gap-x-3 text-[12px] uppercase font-medium text-gray-500 hover:text-primary-700 transition-colors",
// 		linkProps?.className,
// 	)}
// 	href={linkHref}>
// 	Див. Більше
// 	<IoChevronForward
// 		size={14}
// 		className="mb-0.5"
// 	/>
// </Link>
// <h2 className={cn("font-bold text-md text-gray-900 uppercase", titleProps?.className)}>
// 				{title}
// 			</h2>
// <Link
// 			className={cn(
// 				"flex items-center gap-x-3 text-[12px] uppercase font-medium text-gray-500 hover:text-primary-700 transition-colors",
// 				linkProps?.className,
// 			)}
// 			href={linkHref}>
// 			Див. Більше
// 			<IoChevronForward
// 				size={14}
// 				className="mb-0.5"
// 			/>
// 		</Link>
