export const getFileBase64Url = async (url: string): Promise<string> => {
	if (!url || typeof url !== "string") {
		throw new Error("Invalid URL provided")
	}

	// Try to create a URL object to validate the URL
	try {
		new URL(url)
	} catch (error) {
		throw new Error("Invalid URL format")
	}

	const response = await fetch(url)
	// check if the response is OK
	if (!response.ok) {
		throw new Error(`Failed to fetch image: ${response.statusText}`)
	}

	const blob = await response.blob()
	return new Promise((resolve, reject) => {
		const reader = new FileReader()

		reader.onloadend = () => {
			if (reader.result) {
				resolve(reader.result as string)
			} else {
				reject(new Error("Failed to convert image to base64."))
			}
		}

		reader.onerror = () => {
			reject(new Error("Failed to read the image file."))
		}

		reader.readAsDataURL(blob)
	})
}

export const getFileBlob = async (url: string): Promise<Blob> => {
	if (!url || typeof url !== "string") {
		throw new Error("Invalid URL provided")
	}

	// Try to create a URL object to validate the URL
	try {
		new URL(url)
	} catch (error) {
		throw new Error("Invalid URL format")
	}

	try {
		const response = await fetch(url)
		if (!response.ok) {
			throw new Error(`Failed to fetch image: ${response.statusText}`)
		}
		return response.blob()
	} catch (error) {
		if (error instanceof Error) {
			throw new Error(`Failed to fetch blob: ${error.message}`)
		}
		throw new Error("Failed to fetch blob")
	}
}

export const formatBytes = (bytes: number, decimals: number = 2): string => {
	if (!bytes || bytes === 0) return "0 Bytes"

	const k = 1024
	const sizes = ["Bytes", "KB", "MB", "GB", "TB", "PB", "EB", "ZB", "YB"]
	const i = Math.floor(Math.log(bytes) / Math.log(k))

	return `${parseFloat((bytes / Math.pow(k, i)).toFixed(decimals))} ${sizes[i]}`
}

export const isDataImageUrl = (url: string): boolean => {
	return url.startsWith("data:image")
}

export const isBlobUrl = (url: string): boolean => {
	return url.startsWith("blob:")
}
