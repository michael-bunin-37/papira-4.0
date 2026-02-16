"use client"

import * as React from "react"

import type {TInlineSuggestionData, TLinkElement} from "platejs"
import type {PlateElementProps} from "platejs/react"

import {getLinkAttributes} from "@platejs/link"
import {SuggestionPlugin} from "@platejs/suggestion/react"
import {PlateElement} from "platejs/react"

import {cn} from "@/shared/helpers/common.helpers"

export const LinkElementVariants = {
	default:
		"underline underline-offset-4 decoration-dotted bg-yellow-50/30 decoration-yellow-500 text-gray-900",
}

export function LinkElement(props: PlateElementProps<TLinkElement>) {
	return (
		<PlateElement
			{...props}
			as="a"
			className={cn(LinkElementVariants.default, props.className)}
			attributes={{
				...props.attributes,
				...getLinkAttributes(props.editor, props.element),
				onMouseOver: (e) => {
					e.stopPropagation()
				},
			}}>
			{props.children}
		</PlateElement>
	)
}
