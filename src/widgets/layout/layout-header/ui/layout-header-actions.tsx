import {Ui} from "@/features/session/session-menu"
import {cn} from "@/shared/helpers/common.helpers"

type LayoutHeaderActionsProps = {
	className?: string
}

function LayoutHeaderActions({className}: LayoutHeaderActionsProps) {
	return (
		<div className={cn("flex items-center gap-x-2", className)}>
			<Ui />
		</div>
	)
}

export {LayoutHeaderActions}
