"use client"
import * as React from "react"
import {cn} from "@/shared/helpers/common.helpers"
import {Separator} from "@/shared/ui/separator"

export function ToolbarGroup({children, className}: React.ComponentProps<"div">) {
	return (
		<div
			className={cn(
				"group/toolbar-group flex items-center",
				"relative hidden has-[button]:flex",
				className,
			)}>
			<div className="flex items-center">{children}</div>
			<div className="mx-1.5 py-0.5 group-last/toolbar-group:hidden!">
				<Separator
					className="h-4"
					orientation="vertical"
				/>
			</div>
		</div>
	)
}
