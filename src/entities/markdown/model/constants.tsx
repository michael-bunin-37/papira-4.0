import {MarkdownToJSX} from "markdown-to-jsx"
import Image from "next/image"

export const MARKDOWN_VIEWER_BOLD_ELEMENT_ATTRIBUTES = {
	className: "font-medium",
}

export const MARKDOWN_VIEWER_ITALIC_ELEMENT_ATTRIBUTES = {
	className: "italic",
}

export const MARKDOWN_VIEWER_H1_ELEMENT_ATTRIBUTES = {
	className: "first:pt-0 font-medium text-[28px]",
}

export const MARKDOWN_VIEWER_H2_ELEMENT_ATTRIBUTES = {
	className: "first:pt-0 font-medium text-lg",
}

export const MARKDOWN_VIEWER_H3_ELEMENT_ATTRIBUTES = {
	className: "first:pt-0 font-medium text-md",
}

export const MARKDOWN_VIEWER_H4_ELEMENT_ATTRIBUTES = {
	className: "first:pt-0 font-medium text-sm",
}

export const MARKDOWN_VIEWER_H5_ELEMENT_ATTRIBUTES = {
	className: "first:pt-0 font-medium text-xs",
}

export const MARKDOWN_VIEWER_A_ELEMENT_ATTRIBUTES = {
	className: "text-blue-500",
}

export const MARKDOWN_VIEWER_OVERRIDES: MarkdownToJSX.Overrides = {
	img: {
		component: (props: {src: string; alt: string}) => {
			const {src, alt} = props
			return (
				<Image
					src={src}
					alt={alt || ""}
					width={800}
					height={450}
					className="w-full h-auto object-cover rounded"
				/>
			)
		},
	},

	strong: {
		component: "span",
		props: {
			...MARKDOWN_VIEWER_BOLD_ELEMENT_ATTRIBUTES,
		},
	},

	em: {
		component: "em",
		props: {
			...MARKDOWN_VIEWER_ITALIC_ELEMENT_ATTRIBUTES,
		},
	},

	h1: {
		component: "h1",
		props: {
			...MARKDOWN_VIEWER_H1_ELEMENT_ATTRIBUTES,
		},
	},

	h2: {
		component: "h2",
		props: {
			...MARKDOWN_VIEWER_H2_ELEMENT_ATTRIBUTES,
		},
	},

	h3: {
		component: "h3",
		props: {
			...MARKDOWN_VIEWER_H3_ELEMENT_ATTRIBUTES,
		},
	},

	h4: {
		component: "h4",
		props: {
			...MARKDOWN_VIEWER_H4_ELEMENT_ATTRIBUTES,
		},
	},

	h5: {
		component: "h5",
		props: {
			...MARKDOWN_VIEWER_H5_ELEMENT_ATTRIBUTES,
		},
	},

	a: {
		component: "a",
		props: {
			...MARKDOWN_VIEWER_A_ELEMENT_ATTRIBUTES,
		},
	},

	br: {
		component: "br",
	},

	p: {
		component: "p",
	},
} as const
