"use client"

import {cn} from "@/shared/helpers/common.helpers"
import {SlateLeaf, SlateLeafProps} from "platejs"

export const BoldElementVariants = {
	default: "font-medium",
}
export const BoldElement = (props: SlateLeafProps) => {
	const {attributes, children} = props
	return (
		<SlateLeaf
			{...props}
			className={cn(BoldElementVariants.default, attributes.className)}>
			{children}
		</SlateLeaf>
	)
}
