import {cva} from "class-variance-authority"
import {cn} from "@/shared/helpers/common.helpers"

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
