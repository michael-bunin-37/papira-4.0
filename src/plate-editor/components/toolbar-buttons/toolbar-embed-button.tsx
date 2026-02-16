import {ToolbarButton} from "../ui"
import {TMediaEmbedElement} from "platejs"
import {useEditorRef} from "platejs/react"
import {FiFilm, FiLink} from "react-icons/fi"
import {
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuItem,
	DropdownMenuTrigger,
} from "@/shared/ui/dropdown-menu"
import {IoChevronDown} from "react-icons/io5"
import React from "react"
import {EmbedPlugin} from "@/plate-editor/plugins"
import {GiFilmStrip} from "react-icons/gi"

function ToolbarEmbedButton(props: React.ComponentProps<typeof ToolbarButton>) {
	const editor = useEditorRef()

	const handleInsert = () => {
		const url = window.prompt("Введіть URL вбудованого вмісту")
		if (url) handleInsertEmbedNode(url)
	}

	const handleInsertEmbedNode = (url: string) => {
		const selection = editor.selection
		editor.tf.insertNode<TMediaEmbedElement>(
			{
				type: EmbedPlugin.key,
				children: [{text: ""}],
				url,
			},
			{at: selection ?? undefined},
		)
	}

	return (
		<React.Fragment>
			<DropdownMenu>
				<DropdownMenuTrigger asChild>
					<ToolbarButton
						{...props}
						tooltip="Вбудований вміст"
						data-plate-focus
						onMouseDown={(e: React.MouseEvent) => e.preventDefault()}>
						<GiFilmStrip size={14} />
						<IoChevronDown size={12} />
					</ToolbarButton>
				</DropdownMenuTrigger>

				<DropdownMenuContent
					side="bottom"
					align="start">
					<DropdownMenuItem
						onClick={handleInsert}
						onMouseDown={(e: React.MouseEvent) => e.preventDefault()}>
						<FiLink size={14} />
						<span>Вставити через URL</span>
					</DropdownMenuItem>
				</DropdownMenuContent>
			</DropdownMenu>
		</React.Fragment>
	)
}

export {ToolbarEmbedButton}
