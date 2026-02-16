"use client"

import {TagList} from "@/features/tag/tag-list"
import {TAGS} from "@/shared/сonstants/tag.constants"
import {LayoutFooter} from "@/widgets/layout/layout-footer"
import {LayoutHeader} from "@/widgets/layout/layout-header"
import {useParams} from "next/navigation"
import {ArticleList} from "@/features/article/article-list"
import {useGetArticleList} from "@/entities/article/hooks/use-get-article-list"
import {TApiFilterOperator, TApiSortOrder} from "@/shared/types/api.types"
import {Article, ArticleSkeleton, GetArticleListParams} from "@/entities/article"
import {Pagination} from "@/shared/ui/pagination"
import {useMemo, useState} from "react"
import React from "react"

export default function TagPage() {
	const {tag} = useParams()
	const [page, setPage] = useState(1)
	const [pageSize] = useState(12)

	const isLatestNews = tag === "latest"

	const filters: GetArticleListParams["filters"] = useMemo(() => {
		if (isLatestNews) return []
		return [
			{
				filterBy: "tags",
				filterValue: [TAGS[tag as keyof typeof TAGS] || ""],
				filterOperator: TApiFilterOperator.Include,
			},
		]
	}, [tag, isLatestNews])

	// Queries
	const {data, isPending} = useGetArticleList({
		sort: {
			sortBy: "publishedAt",
			sortOrder: TApiSortOrder.Descending,
		},
		filters: filters,
		page,
		pageSize,
	})

	// Handlers
	const onChangePage = (page: number) => {
		setPage(page)
		window.scrollTo({
			top: 0,
			behavior: "instant",
		})
	}

	return (
		<div className="min-h-screen flex flex-col">
			{/* Header */}
			<LayoutHeader />

			{/* Main */}
			<div className="max-w-7xl w-full px-6 mx-auto mt-8 flex-grow space-y-16 lg:space-y-24">
				<div className="space-y-16">
					<TagList />

					<div className="mt-8 space-y-12">
						<h2 className="text-md font-bold uppercase">
							{TAGS[tag as keyof typeof TAGS] ?? (
								<React.Fragment>
									{isLatestNews && <React.Fragment>Останні новини</React.Fragment>}
								</React.Fragment>
							)}
						</h2>

						<div className="grid lg:grid-cols-2 gap-y-12 lg:gap-x-16">
							{data?.data.map((article) => (
								<Article
									key={article.id}
									article={article}
									className="flex-row"
									slotProps={{
										articlePosterProps: {
											className: "w-16 aspect-square",
										},
									}}
								/>
							))}

							{isPending &&
								Array.from(new Array(pageSize)).map((_, index) => (
									<ArticleSkeleton
										key={index}
										className="flex-row"
										slotProps={{
											articlePosterProps: {
												className: "w-16 aspect-square",
											},
										}}
									/>
								))}
						</div>

						{data?.counter && (
							<Pagination
								total={data?.counter || 0}
								page={page}
								pageSize={pageSize}
								onChange={onChangePage}
							/>
						)}
					</div>
				</div>
			</div>

			{/* Footer */}
			<LayoutFooter className="mt-24" />
		</div>
	)
}
