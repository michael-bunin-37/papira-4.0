import {insertLink, unwrapLink, wrapLink} from "@platejs/link"
import {ToolbarButton} from "../ui"
import {
	triggerFloatingLink,
	useLinkToolbarButton,
	useLinkToolbarButtonState,
} from "@platejs/link/react"
import {KEYS, TLinkElement} from "platejs"
import {useEditorRef} from "platejs/react"
import {FiLink} from "react-icons/fi"

function ToolbarLinkButton(props: React.ComponentProps<typeof ToolbarButton>) {
	const editor = useEditorRef()
	const {pressed} = useLinkToolbarButtonState()

	const onClick = () => {
		if (pressed) {
			unwrapLink(editor)
		} else {
			const url = window.prompt("Enter the URL of the link")
			if (url) wrapLink(editor, {url})
		}
	}

	return (
		<ToolbarButton
			{...props}
			onClick={onClick}
			pressed={pressed}
			data-plate-focus
			tooltip="Посилання"
			onMouseDown={(e: React.MouseEvent) => e.preventDefault()}>
			<FiLink size={14} />
		</ToolbarButton>
	)
}

export {ToolbarLinkButton}
