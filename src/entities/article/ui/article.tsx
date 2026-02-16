"use client"

import {cn} from "@/shared/helpers/common.helpers"
import {TArticle} from "../model"
import {ArticlePoster, ArticlePosterProps} from "./article-poster"
import {ArticleTagList, ArticleTagListProps} from "./article-tag-list"
import Link from "next/link"
import {ArticleMeta, ArticleMetaProps} from "./article-meta"

export type ArticleProps = {
	className?: string
	article: TArticle
	slotProps?: {
		articleTitleProps?: React.HTMLAttributes<HTMLParagraphElement>
		articleContentPreviewProps?: React.HTMLAttributes<HTMLParagraphElement>
		articleBodyProps?: React.HTMLAttributes<HTMLDivElement>
		articleBodyHeaderProps?: React.HTMLAttributes<HTMLDivElement>
		articleTagListProps?: Partial<ArticleTagListProps>
		articlePosterProps?: Partial<ArticlePosterProps>
		articleMetaProps?: Partial<ArticleMetaProps>
	}
}

function Article({className, article, slotProps}: ArticleProps) {
	const {
		articleTitleProps,
		articleContentPreviewProps,
		articleBodyProps,
		articleBodyHeaderProps,
		articleTagListProps,
		articlePosterProps,
		articleMetaProps,
	} = slotProps || {}

	return (
		<div className={cn("flex items-start flex-col gap-4 lg:gap-6", className)}>
			{article.posterPath && (
				<ArticlePoster
					href={`/article/${article.id}`}
					posterPath={article.posterPath}
					{...articlePosterProps}
				/>
			)}

			<div className={cn("space-y-3", articleBodyProps?.className)}>
				<div className={cn("space-y-2", articleBodyHeaderProps?.className)}>
					<ArticleTagList
						tags={article.tags}
						{...articleTagListProps}
					/>

					<Link
						href={`/article/${article.id}`}
						passHref>
						<p
							className={cn(
								"hover:decoration-primary-700 underline underline-offset-4 decoration-transparent line-clamp-2 font-bold uppercase text-base",
								articleTitleProps?.className,
							)}>
							{article.title}
						</p>
					</Link>
				</div>

				<p
					className={cn(
						"line-clamp-2 text-sm font-medium text-gray-900",
						articleContentPreviewProps?.className,
					)}>
					{article.contentPreview}
				</p>

				<ArticleMeta
					article={article}
					{...articleMetaProps}
				/>
			</div>
		</div>
	)
}

export {Article}
