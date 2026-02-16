"use client"

import {cn} from "@/shared/helpers/common.helpers"
import {useEditorContext} from "../hooks"
import {PlateEditor} from "@/plate-editor"

type EditorEditorProps = {
	className?: string
}

function EditorEditor({className}: EditorEditorProps) {
	const {plateEditor, handleEditorValueChange} = useEditorContext()

	return (
		<div className={cn("max-w-2xl mx-auto px-6", className)}>
			<PlateEditor
				className="border-b border-gray-200 pb-6"
				slotProps={{
					plateContentProps: {
						className: "font-rubik font-normal space-y-4 leading-[1.5] text-[18px] text-gray-950",
					},
					plateProps: {
						editor: plateEditor,
						// @ts-ignore
						onChange: ({editor, value}) => handleEditorValueChange({editor, value}),
					},
				}}
			/>
		</div>
	)
}

export {EditorEditor}
