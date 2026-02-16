"use client"
import * as React from "react"
import * as ToolbarPrimitive from "@radix-ui/react-toolbar"
import {cn} from "@/shared/helpers/common.helpers"

export function Toolbar({className, ...props}: React.ComponentProps<typeof ToolbarPrimitive.Root>) {
	return (
		<ToolbarPrimitive.Root
			className={cn("relative flex items-center select-none", className)}
			{...props}
		/>
	)
}
