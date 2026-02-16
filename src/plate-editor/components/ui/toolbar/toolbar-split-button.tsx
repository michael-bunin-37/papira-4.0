"use client"
import * as React from "react"
import {cva, type VariantProps} from "class-variance-authority"
import {cn} from "@/shared/helpers/common.helpers"
import {IoChevronDown} from "react-icons/io5"
import {ToolbarButton, toolbarButtonVariants} from "./toolbar-button"
import {ToolbarToggleItem} from "./toolbar-toggle-item"

export const dropdownArrowVariants = cva(
	cn(
		"inline-flex items-center justify-center rounded-r-md text-sm font-medium text-foreground transition-colors disabled:pointer-events-none disabled:opacity-50",
	),
	{
		defaultVariants: {
			size: "sm",
			variant: "default",
		},
		variants: {
			size: {
				default: "h-9 w-6",
				lg: "h-10 w-8",
				sm: "h-8 w-4",
			},
			variant: {
				default:
					"bg-transparent hover:bg-muted hover:text-muted-foreground aria-checked:bg-accent aria-checked:text-accent-foreground",
				outline:
					"border border-l-0 border-input bg-transparent hover:bg-accent hover:text-accent-foreground",
			},
		},
	},
)

export function ToolbarSplitButton({
	className,
	...props
}: React.ComponentPropsWithoutRef<typeof ToolbarButton>) {
	return (
		<ToolbarButton
			className={cn("group flex gap-0 px-0 hover:bg-transparent", className)}
			{...props}
		/>
	)
}

type ToolbarSplitButtonPrimaryProps = Omit<
	React.ComponentPropsWithoutRef<typeof ToolbarToggleItem>,
	"value"
> &
	VariantProps<typeof toolbarButtonVariants>

export function ToolbarSplitButtonPrimary({
	children,
	className,
	size = "sm",
	variant,
	...props
}: ToolbarSplitButtonPrimaryProps) {
	return (
		<span
			className={cn(
				toolbarButtonVariants({
					size,
					variant,
				}),
				"rounded-r-none",
				"group-data-[pressed=true]:bg-accent group-data-[pressed=true]:text-accent-foreground",
				className,
			)}
			{...props}>
			{children}
		</span>
	)
}

export function ToolbarSplitButtonSecondary({
	className,
	size,
	variant,
	...props
}: React.ComponentPropsWithoutRef<"span"> & VariantProps<typeof dropdownArrowVariants>) {
	return (
		<span
			className={cn(
				dropdownArrowVariants({
					size,
					variant,
				}),
				"group-data-[pressed=true]:bg-accent group-data-[pressed=true]:text-accent-foreground",
				className,
			)}
			onClick={(e) => e.stopPropagation()}
			role="button"
			{...props}>
			<IoChevronDown
				size={14}
				className="text-muted-foreground"
				data-icon
			/>
		</span>
	)
}
