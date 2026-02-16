import {cn} from "@/shared/helpers/common.helpers"
import {EditorEditor} from "./editor-editor"
import {EditorForm} from "./editor-form"
import {EditorHeader} from "./editor-header"
import {withEditorContext} from "../helpers"

type Props = {
	className?: string
}

const Editor = withEditorContext(function Editor({className}: Props) {
	return (
		<div className={cn("space-y-6 relative", className)}>
			<EditorHeader />
			<EditorForm />
			<EditorEditor />
		</div>
	)
})

export {Editor}
