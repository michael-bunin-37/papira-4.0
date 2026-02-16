import {cn} from "@/shared/helpers/common.helpers"
import {CDN_URL} from "@/shared/сonstants/app.constants"
import Image, {ImageProps} from "next/image"
import {TArticle} from "../model"
import {useRouter} from "next/navigation"
import {useMemo} from "react"

export type ArticlePosterProps = {
	className?: string
	posterPath: TArticle["posterPath"]
	href?: string

	slotProps?: {
		imageProps?: Partial<ImageProps>
	}
}

function ArticlePoster({className, posterPath, slotProps, href}: ArticlePosterProps) {
	const {imageProps} = slotProps || {}
	const router = useRouter()

	const width = imageProps?.width || 256
	const height = imageProps?.height || 256

	const onClick = () => {
		if (href) router.push(href)
	}

	const posterURL = useMemo(() => {
		if (!posterPath) return null

		try {
			const url = new URL(posterPath)
			url.hostname = CDN_URL!
			return url.toString()
		} catch {
			try {
				return new URL(`${CDN_URL}/${posterPath}`).toString()
			} catch {
				return posterPath
			}
		}
	}, [posterPath])

	if (!posterURL) return null

	return (
		<div
			onClick={onClick}
			className={cn(
				`shrink-0 relative w-full realtive bg-gray-900/10 border border-gray-200 box-content rounded aspect-video`,
				href && "cursor-pointer",
				className,
			)}>
			<Image
				{...imageProps}
				src={posterURL!}
				alt={""}
				width={width}
				height={height}
				className={cn("absolute inset-0 size-full rounded object-cover object-center")}
			/>
		</div>
	)
}

export {ArticlePoster}
