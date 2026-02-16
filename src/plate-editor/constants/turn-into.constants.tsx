import React from "react"

import {FiType} from "react-icons/fi"
import {LuHeading1, LuHeading2} from "react-icons/lu"
import {KEYS} from "platejs"
import {LuHeading3} from "react-icons/lu"
import {LuHeading4} from "react-icons/lu"
import {LuHeading5} from "react-icons/lu"
import {LuHeading6} from "react-icons/lu"

export const TURN_INTO_ITEMS = [
	{
		icon: <FiType />,
		keywords: ["Текст"],
		label: "Текст",
		value: KEYS.p,
	},
	{
		icon: <LuHeading1 />,
		keywords: ["title", "h1"],
		label: "Заголовок 1",
		value: "h1",
	},
	{
		icon: <LuHeading2 />,
		keywords: ["Підзаголовок", "h2"],
		label: "Заголовок 2",
		value: "h2",
	},
	{
		icon: <LuHeading3 />,
		keywords: ["Підзаголовок", "h3"],
		label: "Заголовок 3",
		value: "h3",
	},
	// {
	// 	icon: <LuHeading4 />,
	// 	keywords: ["Підзаголовок", "h4"],
	// 	label: "Заголовок 4",
	// 	value: "h4",
	// },
	// {
	// 	icon: <LuHeading5 />,
	// 	keywords: ["Підзаголовок", "h5"],
	// 	label: "Заголовок 5",
	// 	value: "h5",
	// },
	// {
	// 	icon: <LuHeading6 />,
	// 	keywords: ["Підзаголовок", "h6"],
	// 	label: "Заголовок 6",
	// 	value: "h6",
	// },
]
