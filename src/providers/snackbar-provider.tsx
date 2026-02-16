"use client"

import {ThemeColors} from "@/shared/config/theme"
import React from "react"
import toast, {ToastBar, Toaster} from "react-hot-toast"
import {IoClose} from "react-icons/io5"

type SnackbarProviderProps = {
	children?: React.ReactNode
}

function SnackbarProvider({children}: SnackbarProviderProps) {
	return (
		<React.Fragment>
			<Toaster
				position="top-center"
				toastOptions={{
					duration: 5000,
					style: {
						color: ThemeColors.gray[900],
						background: ThemeColors.gray[100],
						fontSize: 14,
					},
				}}>
				{(t) => (
					<ToastBar toast={t}>
						{({icon, message}) => (
							<div className="flex items-center gap-2">
								{icon}
								<div>{message}</div>
								<button
									onClick={() => toast.dismiss(t.id)}
									aria-label="Close">
									<IoClose size={14} />
								</button>
							</div>
						)}
					</ToastBar>
				)}
			</Toaster>
			{children}
		</React.Fragment>
	)
}

export {SnackbarProvider}
