import {cn} from "@/shared/helpers/common.helpers"
import React from "react"
import {Control, Controller} from "react-hook-form"
import {Textarea, TextareaProps} from "./textarea"

type Props = {
	name: string
	control: Control<any>
} & TextareaProps

function TextareaWithController({control, name, ...props}: Props) {
	return (
		<Controller
			name={name}
			control={control}
			render={({field: {onChange, value, name, ref, onBlur, disabled}, fieldState: {error}}) => (
				<React.Fragment>
					<Textarea
						disabled={disabled}
						ref={ref}
						onBlur={onBlur}
						onChange={onChange}
						value={value}
						name={name}
						{...props}
					/>
					{error && <p className="text-xs text-red-600 mt-2">{error.message}</p>}
				</React.Fragment>
			)}
		/>
	)
}

export {TextareaWithController}
