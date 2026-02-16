import {useEffect, useRef} from "react"

type GlobalEventHandler<T extends Event> = (event: T) => void

export function useGlobalEvent<T extends Event = Event>(
	eventName: string,
	options?: AddEventListenerOptions,
) {
	const handlerRef = useRef<GlobalEventHandler<T> | null>(null)

	useEffect(() => {
		const handler = (event: Event) => {
			if (handlerRef.current) {
				handlerRef.current(event as T)
			}
		}

		window.addEventListener(eventName, handler, options)

		return () => {
			window.removeEventListener(eventName, handler, options)
		}
	}, [eventName, options])

	return (handler: GlobalEventHandler<T>) => {
		handlerRef.current = handler
	}
}
