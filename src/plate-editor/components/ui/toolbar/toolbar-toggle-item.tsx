"use client"
import * as React from "react"
import * as ToolbarPrimitive from "@radix-ui/react-toolbar"
import {type VariantProps} from "class-variance-authority"
import {cn} from "@/shared/helpers/common.helpers"
import {toolbarButtonVariants} from "./toolbar-button"

export function ToolbarToggleItem({
	className,
	size = "sm",
	variant,
	...props
}: React.ComponentProps<typeof ToolbarPrimitive.ToggleItem> &
	VariantProps<typeof toolbarButtonVariants>) {
	return (
		<ToolbarPrimitive.ToggleItem
			className={cn(toolbarButtonVariants({size, variant}), className)}
			{...props}
		/>
	)
}
