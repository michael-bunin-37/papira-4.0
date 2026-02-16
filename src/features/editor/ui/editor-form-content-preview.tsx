import {TextareaWithController} from "@/shared/ui/textarea-with-controller"
import {cn} from "@/shared/helpers/common.helpers"
import {useEditorContext} from "../hooks"

type EditorFormContentPreviewProps = {
	className?: string
}

function EditorFormContentPreview({className}: EditorFormContentPreviewProps) {
	const {control} = useEditorContext()

	return (
		<div className={cn("pl-6 border-l-2 border-indigo-500", className)}>
			<TextareaWithController
				minRows={1}
				maxRows={12}
				control={control}
				name="contentPreview"
				placeholder="Короткий опис публікації"
				className="font-rubik w-full placeholder:text-gray-950/30 leading-[1.5] text-base"
				variant={"primitive"}
			/>
		</div>
	)
}

export {EditorFormContentPreview}
