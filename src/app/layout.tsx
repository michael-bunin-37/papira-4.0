import type {Metadata} from "next"
import {Geist, Geist_Mono, Montserrat, Rubik} from "next/font/google"
import "./globals.css"
import {AppProvider} from "@/providers/app-provider"
import NextTopLoader from "nextjs-toploader"
import {ThemeColors} from "@/shared/config/theme"

const montserrat = Montserrat({
	subsets: ["cyrillic", "latin"],
	weight: ["400", "500", "600", "700", "800", "900"],
	variable: "--font-montserrat",
	display: "swap",
})

const rubik = Rubik({
	weight: ["400", "500", "600", "700", "800", "900"],
	subsets: ["latin"],
	variable: "--font-rubik",
	display: "swap",
})

export const metadata: Metadata = {
	title: "Next.js",
	description: "Next.js",
}

export default function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode
}>) {
	return (
		<html lang="uk">
			<body className={`${montserrat.variable} ${rubik.variable} antialiased`}>
				<NextTopLoader
					showSpinner={false}
					height={5}
					shadow={"transparent"}
					color={ThemeColors.primary[600]}
				/>

				<AppProvider>{children}</AppProvider>
			</body>
		</html>
	)
}
