"use client"

import {useGetArticle, useSuspenseGetArticle} from "@/entities/article/hooks/use-get-article"
import {useSuspenseGetArticleResourceData} from "@/entities/article/hooks/use-get-article-resource-data"
import {ArticleMeta} from "@/entities/article/ui/article-meta"
import {ArticlePoster} from "@/entities/article/ui/article-poster"
import {ArticleTagList} from "@/entities/article/ui/article-tag-list"
import {TagList} from "@/features/tag/tag-list"
import {ArticlePageContent} from "@/widgets/article/article-page-content"
import {ArticlePageSimmilar} from "@/widgets/article/article-page-simmilar"
import {LayoutFooter} from "@/widgets/layout/layout-footer"
import {LayoutHeader} from "@/widgets/layout/layout-header"
import {useParams} from "next/navigation"

export default function ArticlePage() {
	const {articleId} = useParams()
	const {data: article} = useSuspenseGetArticle({id: articleId as string})
	const {data: articleContent} = useSuspenseGetArticleResourceData({id: articleId as string})

	return (
		<div className="min-h-screen flex flex-col">
			{/* Header */}
			<LayoutHeader />

			<div className="max-w-2xl w-full px-6 mx-auto mt-12 space-y-12 flex-grow">
				<div className="space-y-6">
					<ArticleTagList tags={article.tags} />

					<p className="text-xl font-bold uppercase">{article.title}</p>
					<p className="text-gray-800 font-medium pl-6 border-l-1 border-primary-600">
						{article.contentPreview}
					</p>

					<ArticleMeta article={article} />
				</div>

				<ArticlePoster
					posterPath={article.posterPath}
					href={`/article/${article.id}`}
					slotProps={{
						imageProps: {
							width: 1080,
							height: 1080,
						},
					}}
				/>

				<div className="space-y-6">
					<ArticlePageContent
						className="text-md font-rubik space-y-4"
						content={articleContent}
					/>

					<div className="h-px bg-gray-200" />

					<ArticleMeta
						article={article}
						className="text-primary-700"
					/>
				</div>

				<ArticlePageSimmilar article={article} />
			</div>

			{/* Footer */}
			<LayoutFooter className="mt-24" />
		</div>
	)
}
