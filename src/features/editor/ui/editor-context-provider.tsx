import {ReactNode} from "react"
import {EditorContext} from "../model"
import {useEditorContext} from "../hooks/use-editor-context"
import {useEditor} from "../hooks"

type EditorContextProviderProps = {
	children: ReactNode
}

function EditorContextProvider({children}: EditorContextProviderProps) {
	const value = useEditor()
	return <EditorContext.Provider value={value}>{children}</EditorContext.Provider>
}

export {EditorContextProvider}
