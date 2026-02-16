import {cn} from "@/shared/helpers/common.helpers"
import Link from "next/link"
import {TAGS_MAP} from "@/shared/сonstants/tag.constants"

export type ArticleTagListProps = {
	className?: string
	tags: string[]
}

function ArticleTagList({className, tags}: ArticleTagListProps) {
	return (
		<div className={cn("flex flex-wrap items-center gap-2", className)}>
			{tags.map((tag) => (
				<Link
					className={cn(
						"group text-[12px] flex items-center gap-x-2 uppercase font-semibold text-primary-700 hover:text-primary-800 transition-colors",
					)}
					key={tag}
					href={`/tag/${TAGS_MAP[tag]}`}>
					<div className="size-[3px] group-first:hidden rounded-full bg-primary-700" />
					{tag}
				</Link>
			))}
		</div>
	)
}

export {ArticleTagList}
