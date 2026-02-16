import {cn} from "@/shared/helpers/common.helpers"
import Image from "next/image"

type LayoutLogoProps = {
	className?: string
}

function LayoutLogo({className}: LayoutLogoProps) {
	return (
		<Image
			src="/assets/logo.svg"
			alt=""
			width={155}
			height={22}
			className={cn("h-[22px] w-auto", className)}
		/>
	)
}

export {LayoutLogo}
