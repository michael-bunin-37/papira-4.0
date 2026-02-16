export const arrayMove = <T>(array: T[], fromIndex: number, toIndex: number): T[] => {
	const newArray = [...array]
	const [movedItem] = newArray.splice(fromIndex, 1)
	newArray.splice(toIndex, 0, movedItem)
	return newArray
}

export const arraySetByComputeKey = <ArrayItem, Key extends string | number>(
	array: ArrayItem[],
	computeUniqueKey: (item: ArrayItem) => Key,
) => {
	return [...new Set(array.map(computeUniqueKey))]
}

export const arrayMapByComputeKey = <ArrayItem, Key extends string | number>(
	array: ArrayItem[],
	computeUniqueKey: (item: ArrayItem) => Key,
) => {
	return array.reduce((acc, item) => {
		acc[computeUniqueKey(item)] = item
		return acc
	}, {} as Record<Key, ArrayItem>)
}

export function arrayChunk<T extends Array<any>>(array: T, n: number) {
	const segments = []
	for (let i = 0; i < array.length; i += n) {
		segments.push(array.slice(i, i + n))
	}
	return segments as T[]
}
