import {cn} from "@/shared/helpers/common.helpers"
import Markdown, {MarkdownToJSX} from "markdown-to-jsx"
import {MARKDOWN_VIEWER_OVERRIDES} from "../model"

type MarkdownViewerProps = {
	className?: string
	options?: MarkdownToJSX.Options
	markdownString: string
}

function MarkdownViewer({className, options, markdownString}: MarkdownViewerProps) {
	const decodedMarkdownString = markdownString.replace(/&#x([0-9A-Fa-f]+);/g, (_, hex) =>
		String.fromCharCode(parseInt(hex, 16)),
	)

	return (
		<Markdown
			className={cn(className)}
			options={{
				...options,
				disableParsingRawHTML: true,
				overrides: {
					...MARKDOWN_VIEWER_OVERRIDES,
					...options?.overrides,
				},
			}}>
			{decodedMarkdownString}
		</Markdown>
	)
}

export {MarkdownViewer}
