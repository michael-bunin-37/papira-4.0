import {TextareaWithController} from "@/shared/ui/textarea-with-controller"
import {cn} from "@/shared/helpers/common.helpers"
import {useEditorContext} from "../hooks"
import {EditorFormTags} from "./editor-form-tags"
import {EditorFormPoster} from "./editor-form-poster"
import {EditorFormContentPreview} from "./editor-form-content-preview"
import {EditorFormWarning} from "./editor-form-warning"

type EditorFormProps = {
	className?: string
}

function EditorForm({className}: EditorFormProps) {
	const {control, isQueriesFetching, isMutationsPending} = useEditorContext()

	return (
		<div className={cn(className)}>
			<div
				className={cn(
					"space-y-6 max-w-2xl mx-auto px-6",
					(isQueriesFetching || isMutationsPending) && "opacity-50 pointer-events-none",
				)}>
				<EditorFormWarning />

				{/* Feed Post Title */}
				<TextareaWithController
					minRows={1}
					maxRows={12}
					control={control}
					name="title"
					placeholder="Заголовок"
					className="resize-none w-full placeholder:text-gray-950/30 leading-[1.5] font-rubik font-semibold text-gray-950 text-[22px] lg:text-lg overflow-hidden"
					variant={"primitive"}
				/>

				{/* Feed Post Tags */}
				<EditorFormTags className="mt-3" />

				{/* Tags Error */}
				{/* {errors.tags && <p className="text-red-500 text-xs">{errors.tags.message}</p>} */}

				{/* Feed Post Poster */}
				<EditorFormPoster />

				{/* Poster Error */}
				{/* {errors.poster && <p className="text-red-500 text-xs">{errors.poster.message}</p>} */}
				{/* Feed Post Content Preview */}
				<EditorFormContentPreview />
			</div>
		</div>
	)
}

export {EditorForm}
