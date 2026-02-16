import {MarkdownViewer} from "@/entities/markdown"
import {cn} from "@/shared/helpers/common.helpers"

type ArticlePageContentProps = {
	className?: string
	content: string
}

function ArticlePageContent({className, content}: ArticlePageContentProps) {
	return (
		<MarkdownViewer
			className={className}
			markdownString={content}
		/>
	)
}

export {ArticlePageContent}
