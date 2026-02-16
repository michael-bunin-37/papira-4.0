"use client"

import {TImageElement} from "platejs"
import {PlateElement, PlateElementProps} from "platejs/react"
import {Image, useMediaState} from "@platejs/media/react"
import {cn} from "@/shared/helpers/common.helpers"

export const ImageElementVariants = {
	default: "block w-full max-w-full object-cover px-0 pointer-events-none rounded-sm",
}

export const ImageElement = (props: PlateElementProps<TImageElement>) => {
	const state = useMediaState()

	return (
		<PlateElement
			{...props}
			className={cn("", props.attributes.className)}>
			<figure contentEditable={false}>
				<Image
					className={cn(
						ImageElementVariants.default,
						state.focused && state.selected && "ring-2 ring-ring ring-offset-2",
					)}
					alt={props.attributes.alt as string | undefined}
				/>
			</figure>
		</PlateElement>
	)
}
