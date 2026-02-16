"use client"

import * as React from "react"
import * as TabsPrimitive from "@radix-ui/react-tabs"

import {cn} from "@/shared/helpers/common.helpers"

const Tabs = TabsPrimitive.Root

const TabsList = React.forwardRef<
	React.ElementRef<typeof TabsPrimitive.List>,
	React.ComponentPropsWithoutRef<typeof TabsPrimitive.List>
>(({className, ...props}, ref) => (
	<TabsPrimitive.List
		ref={ref}
		className={cn(
			"inline-flex items-center justify-start rounded-md gap-x-4 border-b border-gray-100 w-full",
			// "",
			className,
		)}
		{...props}
	/>
))

TabsList.displayName = TabsPrimitive.List.displayName

const TabsTrigger = React.forwardRef<
	React.ElementRef<typeof TabsPrimitive.Trigger>,
	React.ComponentPropsWithoutRef<typeof TabsPrimitive.Trigger>
>(({className, ...props}, ref) => (
	<TabsPrimitive.Trigger
		ref={ref}
		className={cn(
			// "inline-flex items-center justify-center whitespace-nowrap rounded-md",
			// "px-3 py-1.5 text-sm",
			// "transition-all focus-visible:outline-none disabled:pointer-events-none disabled:opacity-50",
			// "text-gray-500 hover:bg-gray-100/75 data-[state=active]:bg-gray-100 data-[state=active]:text-gray-950",
			// "dark:text-gray-400 dark:data-[state=active]:bg-gray-950 dark:data-[state=active]:text-gray-50",
			"cursor-pointer text-sm text-gray-700 pb-2.5 border-b-[1px] border-transparent hover:border-gray-950 hover:text-gray-950 transition-all ",
			"data-[state=active]:border-gray-950 data-[state=active]:text-gray-950",
			className,
		)}
		{...props}
	/>
))
TabsTrigger.displayName = TabsPrimitive.Trigger.displayName

const TabsContent = React.forwardRef<
	React.ElementRef<typeof TabsPrimitive.Content>,
	React.ComponentPropsWithoutRef<typeof TabsPrimitive.Content>
>(({className, ...props}, ref) => (
	<TabsPrimitive.Content
		ref={ref}
		className={cn("focus-visible:outline-none", className)}
		{...props}
	/>
))
TabsContent.displayName = TabsPrimitive.Content.displayName

export {Tabs, TabsList, TabsTrigger, TabsContent}
