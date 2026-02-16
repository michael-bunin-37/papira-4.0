import {TooltipContent, TooltipProvider, TooltipTrigger, Tooltip} from "@/shared/ui/tooltip"
import clsx, {ClassValue} from "clsx"
import React from "react"
import {twMerge} from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
	return twMerge(clsx(inputs))
}

export function withRef<T extends React.ComponentType<any>>(Component: T) {
	const ComponentWithRef = Component as React.ComponentType<any> & {
		displayName?: string
	}

	return React.forwardRef<React.ComponentRef<T>, React.ComponentPropsWithoutRef<T>>(
		function ExtendComponent(props, ref) {
			return (
				<ComponentWithRef
					{...props}
					ref={ref}
				/>
			)
		},
	)
}

type TooltipProps<T extends React.ElementType> = {
	tooltip?: React.ReactNode
	tooltipContentProps?: Omit<React.ComponentPropsWithoutRef<typeof TooltipContent>, "children">
	tooltipProps?: Omit<React.ComponentPropsWithoutRef<typeof TooltipProvider>, "children">
	tooltipTriggerProps?: React.ComponentPropsWithoutRef<typeof TooltipTrigger>
} & React.ComponentProps<T>

export function withTooltip<T extends React.ElementType>(Component: T) {
	return function ExtendComponent({
		tooltip,
		tooltipContentProps,
		tooltipProps,
		tooltipTriggerProps,
		...props
	}: TooltipProps<T>) {
		const [mounted, setMounted] = React.useState(false)
		React.useEffect(() => {
			setMounted(true)
		}, [])
		const component = <Component {...(props as React.ComponentProps<T>)} />
		if (tooltip && mounted) {
			return (
				<TooltipProvider>
					<Tooltip
						delayDuration={100}
						{...tooltipProps}>
						<TooltipTrigger
							asChild
							{...tooltipTriggerProps}>
							{component}
						</TooltipTrigger>
						<TooltipContent {...tooltipContentProps}>{tooltip}</TooltipContent>
					</Tooltip>
				</TooltipProvider>
			)
		}
		return component
	}
}
