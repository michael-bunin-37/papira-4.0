"use client"

import {createContext} from "react"
import {AppSession} from "./types"

export const SessionContext = createContext<AppSession | null>(null)
