import type {Config} from "tailwindcss"
import {ThemeColors, FontWeights, TailwindScreens, FontSizes} from "./src/shared/config/theme"

export default {
	darkMode: "class",
	content: [
		"./src/app/**/*.{js,ts,jsx,tsx,mdx}",
		"./src/widgets/**/*.{js,ts,jsx,tsx,mdx}",
		"./src/features/**/*.{js,ts,jsx,tsx,mdx}",
		"./src/shared/**/*.{js,ts,jsx,tsx,mdx}",
		"./src/entities/**/*.{js,ts,jsx,tsx,mdx}",
		"./src/plate-editor/**/*.{js,ts,jsx,tsx,mdx}",
		"./src/providers/**/*.{js,ts,jsx,tsx,mdx}",
	],
	theme: {
		fontFamily: {
			montserrat: ["var(--font-montserrat)"],
			rubik: ["var(--font-rubik)"],
		},
		fontWeight: FontWeights,
		screens: TailwindScreens,
		fontSize: FontSizes,
		colors: ThemeColors,
		container: {
			center: true,
		},
	},
} satisfies Config
