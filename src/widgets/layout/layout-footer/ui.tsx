import {cn} from "@/shared/helpers/common.helpers"

type LayoutFooterProps = {
	className?: string
}

function LayoutFooter({className}: LayoutFooterProps) {
	return (
		<div className={cn("bg-gray-100/75 py-6", className)}>
			<div className="max-w-7xl px-6 mx-auto">Footer</div>
		</div>
	)
}

export {LayoutFooter}
