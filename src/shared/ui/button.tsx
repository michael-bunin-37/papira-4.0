import * as React from "react"
import {Slot} from "@radix-ui/react-slot"
import {cva, type VariantProps} from "class-variance-authority"

import {cn} from "@/shared/helpers/common.helpers"

const buttonVariants = cva(
	"cursor-pointer inline-flex items-center justify-center gap-2 whitespace-nowrap rounded text-sm font-medium transition-colors focus-visible:outline-none disabled:pointer-events-none disabled:opacity-50",
	{
		variants: {
			variant: {
				ghost:
					"bg-transparent text-gray-950 hover:bg-gray-100 dark:hover:bg-gray-800 dark:text-white",
				default:
					"bg-gray-100 text-gray-950 hover:bg-gray-200 dark:bg-gray-800 dark:text-white dark:hover:bg-gray-700",
				outline:
					"border border-gray-200 text-gray-950 hover:bg-gray-100 dark:border-gray-800 dark:hover:bg-gray-800 dark:text-white",
				primary: "bg-primary-600 text-white hover:bg-primary-700",
			},
			size: {
				lg: "h-12 text-base px-4",
				default: "h-9 text-sm px-3.5",
				sm: "h-8 text-sm px-2.5",
				xs: "h-7 text-xs px-2",
				icon: "h-8 w-8",
				iconSm: "h-7 w-7",
				iconXs: "h-6 w-6",
			},
		},
		defaultVariants: {
			variant: "default",
			size: "default",
		},
	},
)

export interface ButtonProps
	extends React.ButtonHTMLAttributes<HTMLButtonElement>,
		VariantProps<typeof buttonVariants> {
	asChild?: boolean
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
	({className, variant, size, asChild = false, ...props}, ref) => {
		const Comp = asChild ? Slot : "button"
		return (
			<Comp
				className={cn(buttonVariants({variant, size}), className)}
				ref={ref}
				{...props}
			/>
		)
	},
)

Button.displayName = "Button"

export {Button, buttonVariants}
