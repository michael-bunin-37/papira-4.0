import {Button} from "@/shared/ui/button"
import {Loader} from "@/shared/ui/loader"
import {useSession} from "@/entities/session"
import {cn} from "@/shared/helpers/common.helpers"
import {zodResolver} from "@hookform/resolvers/zod"
import React, {useEffect} from "react"
import {Controller, useForm} from "react-hook-form"
import toast from "react-hot-toast"
import {z} from "zod"
import {useUpdateUser} from "@/entities/user"
import {Input} from "@/shared/ui/input"

type Props = {
	className?: string
}

const displayNameMaxLength = 128

const formSchema = z.object({
	displayName: z
		.string()
		.min(3, "Імʼя користувача має бути не менше 3 символів")
		.max(
			displayNameMaxLength,
			`Імʼя користувача має бути не більше ${displayNameMaxLength} символів`,
		),
})

type TFormSchema = z.infer<typeof formSchema>
const defaultValues: TFormSchema = {
	displayName: "",
}

function ProfileSettingsUpdate({className}: Props) {
	// State
	const session = useSession()

	const {
		setValue,
		control,
		handleSubmit: onSubmit,
		formState: {errors},
		watch,
	} = useForm<TFormSchema>({
		resolver: zodResolver(formSchema),
		defaultValues,
	})

	const values = watch()

	// Mutations
	const {mutate: updateProfile, isPending: isUpdateProfilePending} = useUpdateUser()

	// Handlers
	const handleSubmit = onSubmit((values) => {
		if (!session) return
		updateProfile(
			{
				uid: session.user.id,
				displayName: values.displayName,
			},
			{
				onSuccess: async (data, variables, context) => {
					toast.success("Дані користувача успішно змінено")
					window.location.reload()
				},
			},
		)
	})

	// Effects
	useEffect(() => {
		if (session && session.user.user_metadata) {
			setValue("displayName", session.user.user_metadata.displayName!)
		}
	}, [session])

	return (
		<form
			onSubmit={handleSubmit}
			className={cn(isUpdateProfilePending && "opacity-50 pointer-events-none", className)}>
			<div className="space-y-6">
				{/* Name */}
				<div className="space-y-3">
					<p className="text-xs text-gray-700">Імʼя користувача</p>
					<div className="space-y-2">
						<Controller
							control={control}
							name="displayName"
							render={({field: {onChange, value, name, ref, onBlur, disabled}}) => (
								<Input
									placeholder="Імʼя користувача"
									className="w-full bg-gray-100"
									onChange={onChange}
									value={value}
									name={name}
									ref={ref}
									onBlur={onBlur}
									disabled={disabled}
								/>
							)}
						/>
						<p className="text-xs text-gray-500">
							{values.displayName.length} / {displayNameMaxLength}
						</p>
					</div>
				</div>

				{/* Submit */}
				<Button
					size={"sm"}
					type="submit"
					variant={"outline"}
					disabled={isUpdateProfilePending}>
					{isUpdateProfilePending && <Loader className="text-gray-900" />}
					Зберегти
				</Button>
			</div>
		</form>
	)
}

export {ProfileSettingsUpdate}
