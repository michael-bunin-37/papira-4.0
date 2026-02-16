import {RefObject} from "react"
import {useGlobalEvent} from "@/shared/hooks/use-global-event"

type EventType = "mousedown" | "mouseup" | "touchstart" | "touchend" | "focusin" | "focusout"

export function useOnClickOutside<T extends HTMLElement = HTMLElement>(
	ref: RefObject<T> | RefObject<T>[],
	handler: (event: MouseEvent | TouchEvent | FocusEvent) => void,
	eventType: EventType = "mousedown",
	eventListenerOptions: AddEventListenerOptions = {},
): void {
	const onEvent = useGlobalEvent<MouseEvent | TouchEvent | FocusEvent>(
		eventType,
		eventListenerOptions,
	)

	onEvent((event) => {
		const target = event.target as Node

		// Do nothing if the target is not connected element with document
		if (!target || !target.isConnected) {
			return
		}

		const isOutside = Array.isArray(ref)
			? ref.filter((r) => Boolean(r.current)).every((r) => r.current && !r.current.contains(target))
			: ref.current && !ref.current.contains(target)

		if (isOutside) {
			handler(event as MouseEvent | TouchEvent | FocusEvent)
		}
	})
}
