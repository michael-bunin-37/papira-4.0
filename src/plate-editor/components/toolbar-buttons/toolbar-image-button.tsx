import {insertLink, unwrapLink, wrapLink} from "@platejs/link"
import {ToolbarButton} from "../ui"
import {
	triggerFloatingLink,
	useLinkToolbarButton,
	useLinkToolbarButtonState,
} from "@platejs/link/react"
import {KEYS, TImageElement, TLinkElement} from "platejs"
import {useEditorRef} from "platejs/react"
import {FiImage, FiLink} from "react-icons/fi"
import {insertMedia} from "@platejs/media/react"
import {
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuItem,
	DropdownMenuTrigger,
} from "@/shared/ui/dropdown-menu"
import {IoChevronDown} from "react-icons/io5"
import React from "react"
import {ImagePlugin} from "@/plate-editor/plugins"

function ToolbarImageButton(props: React.ComponentProps<typeof ToolbarButton>) {
	const editor = useEditorRef()
	const inputRef = React.useRef<HTMLInputElement>(null)

	const handleUpload = () => {
		inputRef.current?.click()
	}

	const handleInsert = () => {
		const url = window.prompt("Введіть URL зображення")
		if (url) handleInsertImageNode(url)
	}

	const handleFileInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
		const file = e.target.files?.[0]
		if (file) {
			const url = URL.createObjectURL(file)
			handleInsertImageNode(url)
		}
	}

	const handleInsertImageNode = (url: string) => {
		const selection = editor.selection
		editor.tf.insertNode<TImageElement>(
			{
				type: ImagePlugin.key,
				children: [{text: ""}],
				url: url,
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
						data-plate-focus
						tooltip="Зображення"
						onMouseDown={(e: React.MouseEvent) => e.preventDefault()}>
						<FiImage size={14} />
						<IoChevronDown size={12} />
					</ToolbarButton>
				</DropdownMenuTrigger>

				<DropdownMenuContent
					side="bottom"
					align="start">
					<DropdownMenuItem
						onClick={handleUpload}
						onMouseDown={(e: React.MouseEvent) => e.preventDefault()}>
						<FiImage size={14} />
						<span>Завантажити з комп'ютера</span>
					</DropdownMenuItem>
					<DropdownMenuItem
						onClick={handleInsert}
						onMouseDown={(e: React.MouseEvent) => e.preventDefault()}>
						<FiLink size={14} />
						<span>Вставити через URL</span>
					</DropdownMenuItem>
				</DropdownMenuContent>
			</DropdownMenu>

			<input
				className="hidden"
				type="file"
				ref={inputRef}
				onChange={handleFileInputChange}
				multiple={false}
				accept="image/*"
			/>
		</React.Fragment>
	)
}

export {ToolbarImageButton}
