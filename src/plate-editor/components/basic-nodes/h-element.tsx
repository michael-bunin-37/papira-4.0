"use client"

import {cn} from "@/shared/helpers/common.helpers"
import {H1Plugin, H2Plugin, H3Plugin} from "@platejs/basic-nodes/react"
import {PlateElement, PlateElementProps} from "platejs/react"

export const HElementVariants = {
	default: "first:pt-0 font-medium",
	h1: "text-[28px]",
	h2: "text-lg",
	h3: "text-md",
	h4: "text-sm",
	h5: "text-xs",
}

function HElement(props: PlateElementProps) {
	const {attributes, children, type} = props

	return (
		<PlateElement
			{...props}
			as={type as keyof HTMLElementTagNameMap}
			className={cn(HElementVariants.default, attributes.className, {
				[HElementVariants.h1]: type === H1Plugin.key,
				[HElementVariants.h2]: type === H2Plugin.key,
				[HElementVariants.h3]: type === H3Plugin.key,
			})}
		/>
	)
}

export {HElement}
