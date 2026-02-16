import {GetArticleResponse, TArticle} from "@/entities/article"
import {getArticleQueryKey, getArticleQueryOptions} from "@/entities/article/hooks/use-get-article"
import {getArticleResourceDataQueryOptions} from "@/entities/article/hooks/use-get-article-resource-data"
import {getQueryClient} from "@/shared/helpers/tanstack.helpers"
import {dehydrate, HydrationBoundary} from "@tanstack/react-query"
import {notFound} from "next/navigation"
import type {ReactNode} from "react"

type ArticleLayoutProps = {
	children: ReactNode
	params: Promise<{articleId: string}>
}
export default async function ArticleLayout({children, params}: ArticleLayoutProps) {
	const {articleId} = await params
	const queryClient = getQueryClient()

	await Promise.all([
		queryClient.prefetchQuery(getArticleQueryOptions({id: articleId})),
		queryClient.prefetchQuery(getArticleResourceDataQueryOptions({id: articleId})),
	])

	const article = queryClient.getQueryData<GetArticleResponse>(
		getArticleQueryKey({id: articleId}),
	) as TArticle

	return <HydrationBoundary state={dehydrate(queryClient)}>{children}</HydrationBoundary>
}
