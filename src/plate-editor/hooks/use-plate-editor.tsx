"use client"

import {CreatePlateEditorOptions, usePlateEditor as usePlateEditorBase} from "platejs/react"
import {BasicNodesPlugin, ImagePlugin, LinkPlugin, MediaPlugins} from "../plugins"
import {Value} from "platejs"
import {H1Plugin} from "@platejs/basic-nodes/react"
import {MarkdownPlugin, remarkMdx, remarkMention} from "@platejs/markdown"
import {KEYS} from "platejs"

export const usePlateEditor = (options?: Partial<CreatePlateEditorOptions<Value>>) => {
	const editor = usePlateEditorBase({
		...options,
		plugins: [
			...BasicNodesPlugin,
			...MediaPlugins,
			LinkPlugin,
			MarkdownPlugin.configure({
				options: {
					remarkPlugins: [remarkMdx, remarkMention],
				},
			}),
		],
	})

	return editor
}
