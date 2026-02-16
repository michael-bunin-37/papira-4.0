import {Badge} from "@/shared/ui/badge"
import {cn} from "@/shared/helpers/common.helpers"
import {IoAdd, IoCloseOutline} from "react-icons/io5"
import {useEditorContext} from "../hooks"
import {useGetTagList} from "@/entities/tag/hooks/use-get-tag-list"
import {Popover, PopoverContent, PopoverTrigger} from "@/shared/ui/popover"
import {Button} from "@/shared/ui/button"
import {
	Command,
	CommandInput,
	CommandList,
	CommandGroup,
	CommandEmpty,
	CommandItem,
} from "@/shared/ui/command"
import {useMemo, useState} from "react"

type EditorFormTagsProps = {
	className?: string
}

function EditorFormTags({className}: EditorFormTagsProps) {
	// State
	const [isPopoverOpen, setIsPopoverOpen] = useState(false)
	const {setValue, watch} = useEditorContext()

	const {tags} = watch()

	// Queries
	const {data, isPending} = useGetTagList({page: 1, pageSize: 100})

	// Computed values
	const tagsSet = useMemo(() => new Set(tags), [tags])

	// Handlers
	const handleRemoveTag = (tag: string) => {
		setValue(
			"tags",
			tags.filter((t) => t !== tag),
		)
	}

	const handleAddTag = (tag: string) => {
		setValue("tags", [...tags, tag])
	}

	return (
		<div className={cn("flex flex-wrap items-center gap-2", className)}>
			{tags.map((tag, index) => (
				<Badge
					onClick={() => handleRemoveTag(tag)}
					variant={"default"}
					className="flex items-center gap-x-2 hover:bg-gray-100 cursor-pointer"
					key={index}>
					{tag}
					<IoCloseOutline size={12} />
				</Badge>
			))}

			<Popover
				open={isPopoverOpen}
				onOpenChange={setIsPopoverOpen}>
				<PopoverTrigger asChild>
					<Button
						variant="outline"
						role="combobox"
						size={"xs"}
						aria-expanded={isPopoverOpen}
						className="rounded-full h-6 font-sans">
						<IoAdd className="text-gray-500" />
						Додати категорію
					</Button>
				</PopoverTrigger>
				<PopoverContent
					align="start"
					className="min-w-64 p-0">
					<Command>
						<CommandInput placeholder="Пошук категорій..." />
						<CommandList>
							<CommandEmpty>Немає категорій.</CommandEmpty>
							<CommandGroup>
								{data?.map((keyword) => (
									<CommandItem
										disabled={tagsSet.has(keyword)}
										className={cn(tagsSet.has(keyword) && "opacity-50")}
										key={keyword}
										value={keyword}
										onSelect={() => {
											handleAddTag(keyword)
											setIsPopoverOpen(false)
										}}>
										{keyword}
									</CommandItem>
								))}
							</CommandGroup>
						</CommandList>
					</Command>
				</PopoverContent>
			</Popover>
		</div>
	)
}

export {EditorFormTags}
