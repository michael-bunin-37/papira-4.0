"use client"
import * as React from "react"
import * as ToolbarPrimitive from "@radix-ui/react-toolbar"
import {cva, type VariantProps} from "class-variance-authority"
import {cn, withTooltip} from "@/shared/helpers/common.helpers"
import {IoChevronDown} from "react-icons/io5"
import {ToolbarToggleItem} from "./toolbar-toggle-item"
import {ToolbarToggleGroup} from "./toolbar-toggle-group"

export const toolbarButtonVariants = cva(
	"inline-flex cursor-pointer items-center justify-center gap-2 rounded-md text-sm font-medium whitespace-nowrap transition-[color,box-shadow] outline-none hover:bg-gray-100 hover:text-muted-foreground focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 disabled:pointer-events-none disabled:opacity-50 aria-checked:bg-gray-100 aria-checked:text-gray-900 aria-invalid:border-destructive aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 [&_svg]:pointer-events-none [&_svg]:shrink-0",
	{
		defaultVariants: {
			size: "default",
			variant: "default",
		},
		variants: {
			size: {
				default: "h-9 min-w-9 px-2",
				lg: "h-10 min-w-10 px-2.5",
				sm: "h-8 min-w-8 px-1.5",
			},
			variant: {
				default: "bg-transparent",
				outline:
					"border border-input bg-transparent shadow-xs hover:bg-gray-100 hover:text-gray-900",
			},
		},
	},
)

type ToolbarButtonProps = {
	isDropdown?: boolean
	pressed?: boolean
} & Omit<React.ComponentPropsWithoutRef<typeof ToolbarToggleItem>, "asChild" | "value"> &
	VariantProps<typeof toolbarButtonVariants>

export const ToolbarButton = withTooltip(function ToolbarButton({
	children,
	className,
	isDropdown,
	pressed,
	size = "sm",
	variant,
	...props
}: ToolbarButtonProps) {
	return typeof pressed === "boolean" ? (
		<ToolbarToggleGroup
			disabled={props.disabled}
			value="single"
			type="single">
			<ToolbarToggleItem
				className={cn(
					toolbarButtonVariants({
						size,
						variant,
					}),
					isDropdown && "justify-between gap-1 pr-1",
					className,
				)}
				value={pressed ? "single" : ""}
				{...props}>
				{isDropdown ? (
					<>
						<div className="flex flex-1 items-center gap-2 whitespace-nowrap">{children}</div>
						<div>
							<IoChevronDown
								size={14}
								className="text-muted-foreground"
								data-icon
							/>
						</div>
					</>
				) : (
					children
				)}
			</ToolbarToggleItem>
		</ToolbarToggleGroup>
	) : (
		<ToolbarPrimitive.Button
			className={cn(
				toolbarButtonVariants({
					size,
					variant,
				}),
				isDropdown && "pr-1",
				className,
			)}
			{...props}>
			{children}
		</ToolbarPrimitive.Button>
	)
})
