import {EditorContextProvider} from "./ui/editor-context-provider"

// export const validateData = ({editor, data}: {editor: SlateEditor; data: TFormSchema}) => {
// 	let message: string | null = null
// 	let isValid: boolean = true

// 	if (editor.children.length <= 1) {
// 		message = `Контент занадто короткий. Будь ласка, додайте текст до публікації`
// 		isValid = false
// 	}

// 	if (!data.poster) {
// 		message = `Постер обов'язковий. Будь ласка, додайте постер до публікації`
// 		isValid = false
// 	}

// 	return {message, isValid}
// }

export function withEditorContext<T extends object>(
	Component: React.ComponentType<T>,
) {
	return function WrappedComponent(props: T) {
		return (
			<EditorContextProvider>
				<Component {...props} />
			</EditorContextProvider>
		)
	}
}
