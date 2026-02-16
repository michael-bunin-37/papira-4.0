import {Button} from "@/shared/ui/button"
import {cn} from "@/shared/helpers/common.helpers"
import {IoImageOutline, IoTrashOutline} from "react-icons/io5"
import {useEditorContext} from "../hooks"
import {useMemo} from "react"
import {CDN_URL} from "@/shared/сonstants/app.constants"
import {FileDropzoneUploader} from "@/shared/ui/file-dropzoone-uploader"

type EditorFormPosterProps = {
	className?: string
}

function EditorFormPoster({className}: EditorFormPosterProps) {
	const {watch, setValue} = useEditorContext()
	const {poster} = watch()

	const posterURI = useMemo(() => {
		if (poster instanceof File) return URL.createObjectURL(poster)
		if (typeof poster === "string" && poster.includes(CDN_URL || "")) return poster
		return null
	}, [poster])

	return (
		<div className={cn(className)}>
			{/* Poster Image Preview */}
			{posterURI && (
				<div className="relative rounded-md overflow-hidden">
					<img
						alt=""
						src={posterURI}
						loading="lazy"
						className="w-full aspect-video object-cover object-center"
					/>

					<div className="absolute inset-0 bg-gray-950/30 flex items-start justify-end p-3">
						<Button
							onClick={() => setValue("poster", null)}
							variant={"ghost"}
							size={"iconSm"}
							className="bg-gray-900/50 hover:bg-gray-900/75 hover:text-white rounded-full !text-white">
							<IoTrashOutline size={16} />
						</Button>
					</div>
				</div>
			)}

			{/* Poster Image Dropzone Uploader */}
			{!posterURI && (
				<FileDropzoneUploader
					className={(state) =>
						cn("rounded-md min-h-[296px]", state.isDragActive && "border-blue-600 text-gray-900")
					}
					variant={"default"}
					onDrop={(acceptedFiles) => {
						setValue("poster", acceptedFiles[0])
					}}>
					{({isDragActive}) => (
						<div className="flex items-center justify-center flex-col gap-y-6">
							<IoImageOutline size={24} />
							<p>
								{isDragActive
									? "Перетягніть постер сюди або натисніть для вибору"
									: "Перетягніть постер сюди або натисніть для вибору"}
							</p>
						</div>
					)}
				</FileDropzoneUploader>
			)}
		</div>
	)
}

export {EditorFormPoster}
