import {cn} from "@/shared/helpers/common.helpers"
import {Toolbar, ToolbarGroup} from "../ui/toolbar"
import {KEYS} from "platejs"
import {FiBold, FiItalic, FiUnderline} from "react-icons/fi"
import {
	ToolbarImageButton,
	ToolbarLinkButton,
	ToolbarEmbedButton,
	ToolbarMarkButton,
	TurnIntoToolbarButton,
} from "../toolbar-buttons"

type StaticToolbarProps = {
	className?: string
}

function StaticToolbar({className}: StaticToolbarProps) {
	return (
		<Toolbar className={cn("bg-white", className)}>
			<ToolbarGroup>
				<ToolbarMarkButton
					nodeType={KEYS.bold}
					tooltip="Жирний">
					<FiBold size={14} />
				</ToolbarMarkButton>
				<ToolbarMarkButton
					nodeType={KEYS.italic}
					tooltip="Курсив">
					<FiItalic size={14} />
				</ToolbarMarkButton>
				<ToolbarMarkButton
					nodeType={KEYS.underline}
					tooltip="Підкреслений">
					<FiUnderline size={14} />
				</ToolbarMarkButton>

				<ToolbarLinkButton />
			</ToolbarGroup>

			<ToolbarGroup>
				<TurnIntoToolbarButton />
			</ToolbarGroup>

			<ToolbarGroup>
				<ToolbarImageButton tooltip="Media" />
				<ToolbarEmbedButton tooltip="Embed" />
			</ToolbarGroup>
		</Toolbar>
	)
}

export {StaticToolbar}
