export const formatNumber = (
	number: number,
	options?: {
		locale?: string
		compactDisplay?: "short" | "long"
		notation?: "compact" | "standard"
	},
) => {
	const {locale = "en-US", compactDisplay = "short", notation = "compact"} = options || {}

	return new Intl.NumberFormat(locale, {
		notation: notation,
		compactDisplay: compactDisplay,
	}).format(number)
}
