import colors from "tailwindcss/colors"

export const Breakpoints = {
	xs: 415,
	sm: 576,
	md: 768,
	lg: 992,
	xl: 1280,
	"2xl": 1400,
}

export const TailwindScreens = Object.fromEntries(
	Object.entries(Breakpoints).map(([key, value]) => [key, `${value}px`]),
)

export const FontWeights = {
	normal: "400",
	medium: "500",
	semibold: "600",
	bold: "700",
	extrabold: "800",
	black: "900",
}

export const FontSizes = {
	xs: "13px",
	sm: "14px",
	base: "16px",
	md: "18px",
	lg: "20px",
	xl: "24px",
}

export const ThemeColors = {
	gray: colors.stone,
	red: colors.rose,
	green: colors.green,
	primary: colors.sky,
	yellow: colors.amber,
	black: "#000000",
	white: "#FFFFFF",
	transparent: "transparent",
}
