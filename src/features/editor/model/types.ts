import {z} from "zod"
import {formSchema} from "./form"
import {UseFormReturn} from "react-hook-form"
import {PlateEditor} from "platejs/react"
import {Value} from "platejs"
import {TPlateEditor} from "@/plate-editor"

export type TFormSchema = z.infer<typeof formSchema>

export type EditorContextValue = {
	plateEditor: TPlateEditor
	isEditMode: boolean

	isQueriesFetching: boolean
	isMutationsPending: boolean

	submitError: Error | null

	handleSubmit: (e?: React.BaseSyntheticEvent) => Promise<void>
	handleEditorValueChange: (options: {editor: TPlateEditor; value: Value}) => void
	handleSetEditorValue: (value: Value) => void
} & Omit<UseFormReturn<TFormSchema>, "handleSubmit">
