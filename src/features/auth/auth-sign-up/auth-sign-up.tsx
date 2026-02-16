"use client"

import {cn} from "@/shared/helpers/common.helpers"
import React from "react"
import {AuthWithOauth} from "../auth-with-oauth"
import {z} from "zod"
import {Controller, useForm} from "react-hook-form"
import {zodResolver} from "@hookform/resolvers/zod"
import {useSessionSignUpWithPassword} from "@/entities/session"
import {Loader} from "@/shared/ui/loader"
import {useRouter} from "next/navigation"
import {Input} from "@/shared/ui/input"
import {Button} from "@/shared/ui/button"
import toast from "react-hot-toast"

type Props = {
	className?: string
}

const formSchema = z
	.object({
		email: z.string().email("Введіть коректний email"),
		password: z.string().min(8, "Пароль повинен містити мінімум 8 символів"),
		confirmPassword: z.string().min(8, "Пароль повинен містити мінімум 8 символів"),
	})
	.refine((data) => data.password === data.confirmPassword, {
		message: "Паролі не співпадають",
		path: ["confirmPassword"],
	})

type TFormSchema = z.infer<typeof formSchema>

function AuthSignUp({className}: Props) {
	// State
	const {push} = useRouter()

	const {control, handleSubmit: onSubmit} = useForm<TFormSchema>({
		resolver: zodResolver(formSchema),
		defaultValues: {
			email: "",
			password: "",
			confirmPassword: "",
		},
	})

	// Mutations
	const {mutate: signUp, isPending: isSignUpPending} = useSessionSignUpWithPassword()

	// Handlers
	const handleSubmit = (data: TFormSchema) => {
		signUp(
			{email: data.email, password: data.password, options: {}},
			{
				onSuccess({data}, variables, context) {
					if (data?.user?.email_confirmed_at) {
						toast.success("Вітаємо! Ваш аккаунт успішно зареєстрований.")
						push("/")
					}
				},
			},
		)
	}

	return (
		<div
			className={cn("space-y-6", className, isSignUpPending && "opacity-50 pointer-events-none")}>
			<AuthWithOauth />

			<form
				onSubmit={onSubmit(handleSubmit)}
				className="space-y-6">
				<div className="flex items-center gap-x-6 justify-center">
					<div className="w-full h-[1px] bg-gray-200" />
					<span className="text-sm text-gray-500">Або</span>
					<div className="w-full h-[1px] bg-gray-200" />
				</div>

				<div className="space-y-2">
					<p className="text-xs text-gray-700">Email</p>
					<div>
						<Controller
							control={control}
							name="email"
							render={({
								field: {onChange, value, name, ref, onBlur, disabled},
								fieldState: {error},
							}) => (
								<React.Fragment>
									<Input
										disabled={disabled}
										ref={ref}
										onBlur={onBlur}
										onChange={onChange}
										value={value}
										name={name}
										placeholder="Введіть email"
										className="w-full h-[42px] bg-gray-100"
									/>
									{error && <p className="text-xs text-red-600 mt-2">{error.message}</p>}
								</React.Fragment>
							)}
						/>
					</div>
				</div>

				<div className="space-y-2">
					<p className="text-xs text-gray-700">Пароль</p>

					<div>
						<Controller
							control={control}
							name="password"
							render={({
								field: {onChange, value, name, ref, onBlur, disabled},
								fieldState: {error},
							}) => (
								<React.Fragment>
									<Input
										disabled={disabled}
										ref={ref}
										onBlur={onBlur}
										onChange={onChange}
										value={value}
										name={name}
										type="password"
										placeholder="Введіть пароль"
										className="w-full h-[42px] bg-gray-100"
									/>
									{error && <p className="text-xs text-red-600 mt-2">{error.message}</p>}
								</React.Fragment>
							)}
						/>
					</div>
				</div>

				<div className="space-y-2">
					<p className="text-xs text-gray-700">Повторіть пароль</p>

					<div>
						<Controller
							control={control}
							name="confirmPassword"
							render={({
								field: {onChange, value, name, ref, onBlur, disabled},
								fieldState: {error},
							}) => (
								<React.Fragment>
									<Input
										disabled={disabled}
										ref={ref}
										onBlur={onBlur}
										onChange={onChange}
										value={value}
										name={name}
										type="password"
										placeholder="Введіть пароль"
										className="w-full h-[42px] bg-gray-100"
									/>
									{error && <p className="text-xs text-red-600 mt-2">{error.message}</p>}
								</React.Fragment>
							)}
						/>
					</div>
				</div>

				<Button
					type="submit"
					variant={"primary"}
					className="w-full h-[42px]">
					{isSignUpPending && <Loader />}
					Зареєструватися
				</Button>
			</form>
		</div>
	)
}

export {AuthSignUp}
