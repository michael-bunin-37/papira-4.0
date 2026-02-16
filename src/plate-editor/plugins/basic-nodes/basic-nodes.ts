"use client"

import {BoldElement} from "@/plate-editor/components"
import {HElement} from "@/plate-editor/components/basic-nodes/h-element"
import {
	BlockquotePlugin,
	BoldPlugin,
	H1Plugin,
	H2Plugin,
	H3Plugin,
	H4Plugin,
	H5Plugin,
	H6Plugin,
	ItalicPlugin,
	UnderlinePlugin,
} from "@platejs/basic-nodes/react"

export const BasicNodesPlugin = [
	BoldPlugin.withComponent(BoldElement),
	ItalicPlugin,
	UnderlinePlugin,
	H1Plugin.withComponent(HElement),
	H2Plugin.withComponent(HElement),
	H3Plugin.withComponent(HElement),
	// H4Plugin.withComponent(HElement),
	// H5Plugin.withComponent(HElement),
	// H6Plugin.withComponent(HElement),
	// BlockquotePlugin,
]
