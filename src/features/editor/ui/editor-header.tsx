import {cn} from "@/shared/helpers/common.helpers"
import {useParams, useSearchParams} from "next/navigation"
import {useMemo} from "react"
import {IoCreateOutline} from "react-icons/io5"
import {EditorFormActions} from "./editor-form-actions"

type EditorHeaderProps = {
	className?: string
}

function EditorHeader({className}: EditorHeaderProps) {
	// State
	const params = useParams()
	const publisherSlug = params.slug as string
	const searchParams = useSearchParams()

	// Computed Values
	const isEditMode = useMemo(() => {
		return searchParams.get("feedPostId")
	}, [searchParams])

	return (
		<div className={cn("max-w-2xl mx-auto space-y-6 px-6", className)}>
			<div className="flex items-center justify-between">
				{/* Title */}
				<div className="flex items-center space-x-2">
					<IoCreateOutline size={16} />
					<span className="font-bold text-gray-900">
						{isEditMode ? "Редагувати публікацію" : "Нова публікація"}
					</span>
				</div>

				{/* Actions */}
				<EditorFormActions />
			</div>
		</div>
	)
}

export {EditorHeader}
