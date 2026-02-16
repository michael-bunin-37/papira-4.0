import {Article, TArticle} from "@/entities/article"
import {cn} from "@/shared/helpers/common.helpers"
import {ArticleList} from "@/features/article/article-list"
import {ArticleSkeleton} from "@/entities/article/ui/article-skeleton"
import {TApiFilterOperator, TApiSortOrder} from "@/shared/types/api.types"
import {ArticleListSection} from "@/features/article/article-list-section"
import {TAGS, TAGS_MAP} from "@/shared/сonstants/tag.constants"

type ArticlePageSimmilarProps = {
	className?: string
	article: TArticle
}

function ArticlePageSimmilar({className, article}: ArticlePageSimmilarProps) {
	return (
		<ArticleListSection
			title="Вас може зацікавити"
			href={`/tag/${TAGS_MAP[article.tags[0]]}`}
			slotProps={{
				articleListProps: {
					params: {
						page: 1,
						pageSize: 4,
						filters: [
							{
								filterBy: "tags",
								filterValue: article.tags,
								filterOperator: TApiFilterOperator.Include,
							},
						],
						sort: {
							sortBy: "publishedAt",
							sortOrder: TApiSortOrder.Descending,
						},
					},
					className: "space-y-6",
					renderArticle: (article, index) => (
						<Article
							key={article.id}
							article={article}
							className="flex-row border-b pb-6 border-gray-100 last:border-none last:pb-0"
							slotProps={{
								articlePosterProps: {
									className: "w-16 aspect-square",
								},
							}}
						/>
					),
					renderArticleSkeleton: (index) => (
						<ArticleSkeleton
							className="flex-row border-b pb-6 border-gray-100 last:border-none last:pb-0"
							slotProps={{
								articlePosterProps: {
									className: "w-16 aspect-square",
								},
							}}
							key={index}
						/>
					),
				},
			}}
		/>
	)
}

export {ArticlePageSimmilar}
