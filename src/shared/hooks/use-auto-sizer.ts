import {useState, useLayoutEffect, useRef} from "react"

export function useAutoSizer<T extends HTMLElement>() {
	const ref = useRef<T | null>(null)
	const [size, setSize] = useState({width: 0, height: 0})

	useLayoutEffect(() => {
		if (!ref.current) return

		const el = ref.current

		const observer = new ResizeObserver((entries) => {
			for (let entry of entries) {
				const {width, height} = entry.contentRect
				setSize({width, height})
			}
		})

		observer.observe(el)

		return () => observer.disconnect()
	}, [])

	return {ref, ...size}
}
