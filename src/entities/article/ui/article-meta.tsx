import {cn} from "@/shared/helpers/common.helpers"
import {TArticle} from "../model"
import moment from "moment"

export type ArticleMetaProps = {
	className?: string
	article: TArticle
}

function ArticleMeta({className, article}: ArticleMetaProps) {
	return (
		<div
			className={cn(
				"flex items-center gap-x-2 text-[12px] uppercase font-medium text-gray-500",
				className,
			)}>
			<span className="">{moment(article.publishedAt).format("LLL")}</span>
		</div>
	)
}

export {ArticleMeta}
