"use client"
import * as React from "react"
import * as ToolbarPrimitive from "@radix-ui/react-toolbar"
import {cn} from "@/shared/helpers/common.helpers"

export function ToolbarLink({
	className,
	...props
}: React.ComponentProps<typeof ToolbarPrimitive.Link>) {
	return (
		<ToolbarPrimitive.Link
			className={cn("font-medium underline underline-offset-4", className)}
			{...props}
		/>
	)
}
