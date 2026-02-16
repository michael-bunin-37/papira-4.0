"use client"

import {Editor} from "@/features/editor"
import {LayoutFooter} from "@/widgets/layout/layout-footer"
import {LayoutHeader} from "@/widgets/layout/layout-header"

export default function EditorPage() {
	return (
		<div className="min-h-screen flex flex-col">
			<LayoutHeader />

			<div className="flex-grow max-w-2xl w-full mx-auto mt-12 px-6">
				<Editor />
			</div>

			<LayoutFooter className="mt-24" />
		</div>
	)
}
