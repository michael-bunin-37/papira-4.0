"use client"

import {Article, ArticleSkeleton} from "@/entities/article"
import {ArticleList} from "@/features/article/article-list"
import {ArticleListSection} from "@/features/article/article-list-section"
import {TagList} from "@/features/tag/tag-list"
import {cn} from "@/shared/helpers/common.helpers"
import {TApiFilterOperator, TApiSortOrder} from "@/shared/types/api.types"
import {TAGS} from "@/shared/сonstants/tag.constants"
import {LayoutFooter} from "@/widgets/layout/layout-footer"
import {LayoutHeader} from "@/widgets/layout/layout-header"
import Link from "next/link"
import {IoChevronForward} from "react-icons/io5"

export default function Home() {
	return (
		<div className="min-h-screen flex flex-col">
			{/* Header */}
			<LayoutHeader />

			{/* Main */}
			<div className="max-w-7xl w-full px-6 mx-auto mt-8 flex-grow space-y-16 lg:space-y-24">
				<div className="space-y-16">
					<TagList />

					<div className="grid grid-cols-12 max-lg:gap-y-16 lg:gap-x-16">
						<div className="col-span-12 lg:col-span-4 max-lg:order-2">
							<ArticleListSection
								title={TAGS.operational}
								href="/tag/operational"
								slotProps={{
									articleListProps: {
										params: {
											page: 1,
											pageSize: 4,
											filters: [
												{
													filterBy: "tags",
													filterValue: [TAGS.operational],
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
						</div>

						<div className="col-span-12 lg:col-span-8 max-lg:order-1">
							<ArticleListSection
								title={TAGS.highlights}
								href="/tag/highlights"
								slotProps={{
									articleListProps: {
										params: {
											page: 1,
											pageSize: 5,
											filters: [
												{
													filterBy: "tags",
													filterValue: [TAGS.highlights],
													filterOperator: TApiFilterOperator.Include,
												},
											],
											sort: {
												sortBy: "publishedAt",
												sortOrder: TApiSortOrder.Descending,
											},
										},
										className: "space-y-12",
										renderArticle: (article, index) =>
											index === 0 ? (
												<Article
													key={article.id}
													article={article}
													className="border-b pb-6 border-gray-100 last:border-none last:pb-0"
													slotProps={{
														articleTitleProps: {
															className: "text-base md:text-md",
														},
														articleContentPreviewProps: {
															className: "md:text-base",
														},
														articlePosterProps: {
															slotProps: {
																imageProps: {
																	height: 1080,
																	width: 1080,
																},
															},
														},
													}}
												/>
											) : (
												<Article
													key={article.id}
													article={article}
													className="flex-row border-b pb-6 border-gray-100 last:border-none last:pb-0"
													slotProps={{
														articlePosterProps: {
															className: "w-16 aspect-square lg:w-64 lg:aspect-video",
														},
													}}
												/>
											),
										renderArticleSkeleton: (index) =>
											index === 0 ? (
												<ArticleSkeleton
													key={index}
													className="border-b pb-6 border-gray-100 last:border-none last:pb-0"
													slotProps={{
														articleTitleProps: {
															className: "text-base md:text-md",
														},
														articleContentPreviewProps: {
															className: "md:text-base",
														},
														articlePosterProps: {
															slotProps: {
																imageProps: {
																	height: 1080,
																	width: 1080,
																},
															},
														},
													}}
												/>
											) : (
												<ArticleSkeleton
													key={index}
													className="flex-row border-b pb-6 border-gray-100 last:border-none last:pb-0"
													slotProps={{
														articlePosterProps: {
															className: "w-16 aspect-square lg:w-64 lg:aspect-video",
														},
													}}
												/>
											),
									},
								}}
							/>
						</div>
					</div>
				</div>

				<ArticleListSection
					title={"Останні новини"}
					href="/tag/latest"
					slotProps={{
						articleListProps: {
							params: {
								page: 1,
								pageSize: 8,
								filters: [],
								sort: {
									sortBy: "publishedAt",
									sortOrder: TApiSortOrder.Descending,
								},
							},
							className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-x-4 gap-y-12",
							renderArticle: (article, index) => (
								<Article
									key={article.id}
									article={article}
									className=""
									slotProps={{
										articlePosterProps: {},
									}}
								/>
							),
							renderArticleSkeleton: (index) => <ArticleSkeleton key={index} />,
						},
					}}
				/>

				<div className="flex max-lg:flex-col gap-y-16 lg:gap-x-16">
					<ArticleListSection
						className="flex-1"
						title={TAGS.society}
						href="/tag/society"
						slotProps={{
							articleListProps: {
								params: {
									page: 1,
									pageSize: 4,
									filters: [
										{
											filterBy: "tags",
											filterValue: [TAGS.society],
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
										key={index}
										className="flex-row border-b pb-6 border-gray-100 last:border-none last:pb-0"
										slotProps={{
											articlePosterProps: {
												className: "w-16 aspect-square",
											},
										}}
									/>
								),
							},
						}}
					/>

					<div className="max-lg:hidden w-px bg-gray-200" />

					<ArticleListSection
						className="flex-1"
						title={TAGS.people}
						href="/tag/people"
						slotProps={{
							articleListProps: {
								params: {
									page: 1,
									pageSize: 4,
									filters: [
										{
											filterBy: "tags",
											filterValue: [TAGS.people],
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
				</div>

				<div className="flex max-lg:flex-col gap-y-16 lg:gap-x-16">
					<ArticleListSection
						className="flex-1"
						title={TAGS.society}
						href="/tag/society"
						slotProps={{
							articleListProps: {
								params: {
									page: 1,
									pageSize: 4,
									filters: [
										{
											filterBy: "tags",
											filterValue: [TAGS.society],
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

					<div className="max-lg:hidden w-px bg-gray-200" />

					<ArticleListSection
						className="flex-1"
						title={TAGS.people}
						href="/tag/people"
						slotProps={{
							articleListProps: {
								params: {
									page: 1,
									pageSize: 4,
									filters: [
										{
											filterBy: "tags",
											filterValue: [TAGS.people],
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
				</div>
			</div>

			{/* Footer */}
			<LayoutFooter className="mt-24" />
		</div>
	)
}
