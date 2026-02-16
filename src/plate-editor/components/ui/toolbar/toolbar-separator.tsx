"use client"
import * as React from "react"
import * as ToolbarPrimitive from "@radix-ui/react-toolbar"
import {cn} from "@/shared/helpers/common.helpers"

export function ToolbarSeparator({
	className,
	...props
}: React.ComponentProps<typeof ToolbarPrimitive.Separator>) {
	return (
		<ToolbarPrimitive.Separator
			className={cn("mx-2 my-1 w-px shrink-0 bg-border", className)}
			{...props}
		/>
	)
}
