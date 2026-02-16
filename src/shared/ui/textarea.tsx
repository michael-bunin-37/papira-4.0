import * as React from "react"

import {cn} from "@/shared/helpers/common.helpers"
import {cva, VariantProps} from "class-variance-authority"
import TextareaAutosize, {TextareaAutosizeProps} from "react-textarea-autosize"

const textAreaVariants = cva(
	"flex w-full rounded text-sm transition-colors focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50",
	{
		variants: {
			variant: {
				default:
					"border border-gray-200 bg-transparent px-3 py-2 ring-offset-white placeholder:text-gray-500 focus-visible:ring-1 focus-visible:ring-gray-500 focus-visible:ring-offset-0 dark:border-gray-800 dark:ring-offset-gray-950 dark:placeholder:text-gray-400 dark:focus-visible:ring-gray-300",
				primitive:
					"border-none bg-transparent outline-none ring-0 ring-offset-0 shadow-none p-0 m-0",
			},
		},
		defaultVariants: {
			variant: "default",
		},
	},
)
export type TextareaProps = React.TextareaHTMLAttributes<HTMLTextAreaElement> &
	VariantProps<typeof textAreaVariants> &
	TextareaAutosizeProps & {
		asChild?: boolean
	}

const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
	({className, variant, ...props}, ref) => {
		// const handleInput = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
		// 	const textarea = e.target
		// 	textarea.style.height = "auto"
		// 	textarea.style.height = `${textarea.scrollHeight}px`
		// }

		return (
			<TextareaAutosize
				className={cn(textAreaVariants({variant}), className)}
				ref={ref}
				rows={1}
				{...props}
			/>
		)
	},
)

Textarea.displayName = "Textarea"

export {Textarea}
