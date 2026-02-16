import {useEffect, useState} from "react"

export const useScrollDirection = () => {
	const [scrollDirection, setScrollDirection] = useState<null | "down" | "up">(null)

	useEffect(() => {
		const threshold = 56
		let lastScrollY = window.pageYOffset
		let ticking = false

		const updateScrollDir = () => {
			const scrollY = window.pageYOffset

			if (Math.abs(scrollY - lastScrollY) < threshold) {
				ticking = false
				return
			}
			setScrollDirection(scrollY > lastScrollY ? "down" : "up")
			lastScrollY = scrollY > 0 ? scrollY : 0
			ticking = false
		}

		const onScroll = () => {
			if (!ticking) {
				window.requestAnimationFrame(updateScrollDir)
				ticking = true
			}
		}

		window.addEventListener("scroll", onScroll)

		return () => window.removeEventListener("scroll", onScroll)
	}, [setScrollDirection])

	return {scrollDirection, setScrollDirection}
}
