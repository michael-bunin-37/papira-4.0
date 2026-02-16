import {ImagePlugin as BaseImagePlugin} from "@platejs/media/react"
import {ImageElement} from "@/plate-editor/components"

export const ImagePlugin = BaseImagePlugin.configure({
	options: {
		disableEmbedInsert: false,
		disableUploadInsert: false,
	},
	render: {
		node: ImageElement,
	},
})
