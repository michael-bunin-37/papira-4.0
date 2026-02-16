import * as React from "react"
import {cva, type VariantProps} from "class-variance-authority"

import {cn} from "@/shared/helpers/common.helpers"

const badgeVariants = cva(
	"inline-flex items-center border-transparent rounded-full text-xs font-normal transition-colors focus:outline-none",
	{
		variants: {
			variant: {
				default:
					"border-transparent bg-gray-100 text-gray-950 hover:bg-gray-200 dark:bg-gray-800 dark:text-white dark:hover:bg-gray-700",
				outline: "border border-gray-200 text-gray-950 dark:text-gray-50",
				ghost: "border-none bg-transparent hover:bg-gray-100 text-gray-950",
			},
			size: {
				lg: "h-7 px-2.5 text-xs",
				default: "h-6 px-2 text-xs",
				sm: "h-5 px-2 text-xs",
			},
		},
		defaultVariants: {
			variant: "default",
			size: "default",
		},
	},
)

export interface BadgeProps
	extends React.HTMLAttributes<HTMLDivElement>,
		VariantProps<typeof badgeVariants> {}

function Badge({className, variant, size, ...props}: BadgeProps) {
	return (
		<div
			className={cn(badgeVariants({variant, size}), className)}
			{...props}
		/>
	)
}

export {Badge, badgeVariants}
