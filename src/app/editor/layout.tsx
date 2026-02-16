import {Metadata} from "next"

export const metadata: Metadata = {
	title: "Papira - Додати / Відредагувати публікацію",
	robots: {
		index: false,
		follow: false,
	},
}

export default function PutFeedPostLayout({children}: {children: React.ReactNode}) {
	return children
}
