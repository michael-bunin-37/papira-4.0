export const getFormDataPayload = (payload: Record<string, any | any[]>) => {
	const formData = new FormData()

	Object.entries(payload).forEach(([key, value]) => {
		if (value === null || value === undefined) return

		if (value instanceof File || value instanceof Blob) {
			formData.append(key, value)
			return
		}

		if (Array.isArray(value)) {
			value.filter(Boolean).forEach((item) => formData.append(key, item))
			return
		}

		if (typeof value === "object") {
			formData.append(key, JSON.stringify(value))
			return
		}

		formData.append(key, String(value))
	})

	return formData
}
