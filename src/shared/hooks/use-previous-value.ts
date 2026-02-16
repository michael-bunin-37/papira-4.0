import {useEffect} from "react"
import {useRef} from "react"

export const usePreviousValue = (value: any) => {
	const ref = useRef(undefined)

	useEffect(() => {
		ref.current = value
	}, [value])

	return ref.current
}
