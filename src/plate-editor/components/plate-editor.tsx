"use client"

import React from "react"
import {
	Plate,
	PlateContent,
	PlateContentProps,
	PlateEditor as PlateEditorBase,
	PlateProps,
} from "platejs/react"
import {usePlateEditor} from "../hooks"
import {StaticToolbar} from "./statis-toolbar"
import {cn} from "@/shared/helpers/common.helpers"

type PlateEditorProps = {
	className?: string
	slotProps: {
		plateProps: Omit<PlateProps<PlateEditorBase>, "children">
		plateContentProps?: Partial<PlateContentProps>
	}
}

function PlateEditor({className, slotProps}: PlateEditorProps) {
	const {plateContentProps, plateProps} = slotProps || {}

	return (
		<Plate {...plateProps}>
			<div className={cn("relative space-y-6", className)}>
				<StaticToolbar className="sticky top-0 z-10 border-b border-gray-200 py-3" />
				<PlateContent
					className={cn(
						"focus:outline-none font-rubik font-normal space-y-4 leading-[1.5] text-[18px] text-gray-950",
						plateContentProps?.className,
					)}
					placeholder={"Напишіть свій контент тут..."}
				/>
			</div>
		</Plate>
	)
}

export {PlateEditor}
