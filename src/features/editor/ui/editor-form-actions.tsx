import {Button} from "@/shared/ui/button"
import {cn} from "@/shared/helpers/common.helpers"
import {Loader} from "@/shared/ui/loader"
import {useEditorContext} from "../hooks"

type EditorFormActionsProps = {
	className?: string
}

function EditorFormActions({className}: EditorFormActionsProps) {
	// State
	const {isEditMode, isMutationsPending, handleSubmit} = useEditorContext()

	return (
		<div className={cn(className)}>
			<Button
				disabled={isMutationsPending}
				onClick={handleSubmit}
				variant={"default"}
				className="rounded-full bg-primary-600 hover:bg-primary-700 text-white"
				size={"xs"}>
				{isMutationsPending && (
					<Loader
						size={16}
						className="text-white"
					/>
				)}
				{isEditMode ? "Оновити" : "Опублікувати"}
			</Button>
		</div>
	)
}

export {EditorFormActions}
