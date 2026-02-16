import {cn} from "@/shared/helpers/common.helpers"
import {ArticleTagListProps} from "./article-tag-list"
import {ArticlePosterProps} from "./article-poster"
import {ArticleMetaProps} from "./article-meta"

type ArticleSkeletonProps = {
	className?: string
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

function ArticleSkeleton({className, slotProps}: ArticleSkeletonProps) {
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
		<div className={cn("flex items-start flex-col gap-4 lg:gap-6 animate-pulse", className)}>
			<div
				className={cn(
					`shrink-0 relative w-full realtive bg-gray-200 border border-gray-100 rounded aspect-video`,
					articlePosterProps?.className,
				)}
			/>

			<div className={cn("space-y-3 flex-grow w-full", articleBodyProps?.className)}>
				<div className={cn("flex-1 space-y-2", articleBodyHeaderProps?.className)}>
					<div className={cn("flex flex-wrap items-center gap-2", articleTagListProps?.className)}>
						<div className="h-3 w-8 bg-gray-200 rounded" />
						<div className="h-3 w-12 bg-gray-200 rounded" />
					</div>

					<div className={cn("h-4 w-[90%] bg-gray-200 rounded", articleTitleProps?.className)} />
				</div>

				<div className={cn("space-y-2", articleContentPreviewProps?.className)}>
					<div className="h-3 w-full bg-gray-200 rounded" />
					<div className="h-3 w-5/6 bg-gray-200 rounded" />
				</div>

				<div className={cn("flex items-center gap-x-2", articleMetaProps?.className)}>
					<div className="h-3 w-32 bg-gray-200 rounded" />
				</div>
			</div>
		</div>
	)
}

export {ArticleSkeleton}
