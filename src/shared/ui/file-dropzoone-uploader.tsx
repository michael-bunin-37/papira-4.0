import {cn} from "@/shared/helpers/common.helpers"
import {cva, VariantProps} from "class-variance-authority"
import {useCallback} from "react"
import Dropzone, {
	useDropzone,
	DropzoneOptions,
	DropzoneRootProps,
	DropzoneState,
} from "react-dropzone"

export const fileDropzoneVariants = cva("", {
	variants: {
		variant: {
			primitive: "",
			default:
				"flex items-center justify-center p-12 rounded-[4px] bg-gray-100 text-gray-700 focus:ring-1 text-sm border border-dashed border-gray-200 border-gray-200 cursor-pointer hover:border-blue-600 hover-text-gray-900 transition-colors",
		},
	},
	defaultVariants: {
		variant: "default",
	},
})

type FileDropzoneUploaderProps = VariantProps<typeof fileDropzoneVariants> &
	DropzoneOptions & {
		className?: string | ((props: DropzoneState) => string)
		children?: React.ReactNode | ((props: DropzoneState) => React.ReactNode)
	}

export const FileDropzoneUploader = ({
	variant,
	className,
	children,
	...props
}: FileDropzoneUploaderProps) => {
	return (
		<Dropzone {...props}>
			{(state) => (
				<div
					{...state.getRootProps()}
					className={cn(
						fileDropzoneVariants({variant}),
						typeof className === "function" ? className(state) : className,
					)}>
					<input {...state.getInputProps()} />

					{typeof children === "function" ? children(state) : children}
				</div>
			)}
		</Dropzone>
	)
}
