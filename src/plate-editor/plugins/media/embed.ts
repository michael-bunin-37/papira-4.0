import {MediaEmbedPlugin as BaseEmbedPlugin} from "@platejs/media/react"
import {EmbedElement} from "@/plate-editor/components/embed"

export const EmbedPlugin = BaseEmbedPlugin.configure({
	render: {
		node: EmbedElement,
	},
})
