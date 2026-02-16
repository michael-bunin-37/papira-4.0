"use client"
import * as React from "react"
import type {DropdownMenuProps} from "@radix-ui/react-dropdown-menu"
import type {TElement} from "platejs"
import {DropdownMenuItemIndicator} from "@radix-ui/react-dropdown-menu"
import {KEYS} from "platejs"
import {useEditorRef, useSelectionFragmentProp} from "platejs/react"
import {
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuRadioItem,
	DropdownMenuTrigger,
} from "@/shared/ui/dropdown-menu"
import {TURN_INTO_ITEMS} from "../../constants/turn-into.constants"
import {getBlockType, setBlockType} from "@/plate-editor/helpers"
import {ToolbarButton, ToolbarMenuGroup} from "../ui"
import {IoCheckmark} from "react-icons/io5"

export function TurnIntoToolbarButton(props: DropdownMenuProps) {
	// State
	const editor = useEditorRef()
	const [open, setOpen] = React.useState(false)

	// Computed
	const value = useSelectionFragmentProp({
		defaultValue: KEYS.p,
		getProp: (node) => getBlockType(node as TElement),
	})

	const selectedItem = React.useMemo(
		() => TURN_INTO_ITEMS.find((item) => item.value === (value ?? KEYS.p)) ?? TURN_INTO_ITEMS[0],
		[value],
	)
	return (
		<DropdownMenu
			open={open}
			onOpenChange={setOpen}
			modal={false}
			{...props}>
			<DropdownMenuTrigger asChild>
				<ToolbarButton
					className="min-w-36 text-sm font-normal px-3"
					pressed={open}
					tooltip="Перетворити на"
					isDropdown>
					{selectedItem.label}
				</ToolbarButton>
			</DropdownMenuTrigger>
			<DropdownMenuContent
				className="ignore-click-outside/toolbar min-w-0"
				onCloseAutoFocus={(e: Event) => {
					e.preventDefault()
					editor.tf.focus()
				}}
				align="start">
				<ToolbarMenuGroup
					value={value}
					onValueChange={(type) => {
						setBlockType(editor, type)
					}}
					label="Перетворити на">
					{TURN_INTO_ITEMS.map(({icon, label, value: itemValue}) => (
						<DropdownMenuRadioItem
							key={itemValue}
							className="min-w-48"
							value={itemValue}>
							<span>{icon}</span>
							<span>{label}</span>
						</DropdownMenuRadioItem>
					))}
				</ToolbarMenuGroup>
			</DropdownMenuContent>
		</DropdownMenu>
	)
}
