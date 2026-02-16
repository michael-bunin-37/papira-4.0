"use client"

import {useEffect, useState} from "react"

export const useMediaQuery = (query: string): boolean => {
	const [matches, setMatches] = useState<boolean>(() => {
		if (typeof window !== "undefined") {
			return window.matchMedia(query).matches
		}
		return false
	})

	useEffect(() => {
		if (typeof window === "undefined") {
			return
		}

		const mediaQueryList = window.matchMedia(query)

		const handleChange = (event: MediaQueryListEvent) => {
			setMatches(event.matches)
		}

		// Set initial value
		setMatches(mediaQueryList.matches)

		// Add listener
		mediaQueryList.addEventListener("change", handleChange)

		// Cleanup
		return () => {
			mediaQueryList.removeEventListener("change", handleChange)
		}
	}, [query])

	return matches
}

export default useMediaQuery
