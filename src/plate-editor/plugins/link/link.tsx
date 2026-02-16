import {LinkElement} from "@/plate-editor/components/link/link-element"
import {LinkPlugin as BaseLinkPlugin} from "@platejs/link/react"

export const LinkPlugin = BaseLinkPlugin.configure({
	render: {
		node: LinkElement,
	},
})
