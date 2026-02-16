"use client"

import {cn} from "@/shared/helpers/common.helpers"
import {TagListItem} from "./tag-list-item"
import {TAGS} from "@/shared/сonstants/tag.constants"
import {
	DropdownMenu,
	DropdownMenuTrigger,
	DropdownMenuContent,
	DropdownMenuItem,
} from "@/shared/ui/dropdown-menu"
import Link from "next/link"
import {IoChevronDownOutline} from "react-icons/io5"
import {useParams} from "next/navigation"

type TagListProps = {
	className?: string
}

function TagList({className}: TagListProps) {
	const splitNumber = 8

	let splittedTags = Object.entries(TAGS).slice(0, splitNumber)
	let restTags = Object.entries(TAGS).slice(splitNumber)

	return (
		<div className={cn("flex flex-wrap items-center gap-3", className)}>
			<TagListItem
				href={`/tag/latest`}
				label="Останні новини"
			/>

			{splittedTags.map(([key, value]) => (
				<TagListItem
					key={key as string}
					href={`/tag/${key}`}
					label={value}
				/>
			))}

			<DropdownMenu>
				<DropdownMenuTrigger asChild>
					<button
						className={cn(
							"group outline-none ring-0 flex items-center gap-x-2 text-xs font-semibold uppercase transition-all hover:text-primary-700 cursor-pointer",
						)}>
						Більше
						<IoChevronDownOutline
							size={14}
							className="transition-colors text-gray-500 group-hover:text-primary-700"
						/>
					</button>
				</DropdownMenuTrigger>
				<DropdownMenuContent align="start">
					{restTags.map(([key, value]) => (
						<DropdownMenuItem
							className="font-medium"
							key={key}
							asChild>
							<Link href={`/tag/${key}`}>{value}</Link>
						</DropdownMenuItem>
					))}
				</DropdownMenuContent>
			</DropdownMenu>
		</div>
	)
}

export {TagList}
