import {cn} from "@/shared/helpers/common.helpers"
import {Alert} from "@/shared/ui/alert"
import {useEditorContext} from "../hooks"

type EditorFormWarningProps = {
	className?: string
}

function EditorFormWarning({className}: EditorFormWarningProps) {
	const {
		formState: {errors},
	} = useEditorContext()

	const {submitError} = useEditorContext()

	const hasErrors = Object.values(errors).some((error) => error)

	if (!hasErrors && !submitError) return null

	return (
		<Alert
			variant="warning"
			className={cn(className, "text-sm")}>
			{submitError && <p>- {submitError.message}</p>}
			{errors.title && <p>- {errors.title.message}</p>}
			{errors.contentPreview && <p>- {errors.contentPreview.message}</p>}
			{errors.poster && <p>- {errors.poster.message}</p>}
			{errors.tags && <p>- {errors.tags.message}</p>}
		</Alert>
	)
}

export {EditorFormWarning}
