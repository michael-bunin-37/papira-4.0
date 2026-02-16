import {TCompany} from "@/entities/company/model"

export type TArticle = {
	id: string
	posterPath?: string | null
	title: string
	publishedAt: string
	tags: string[]
	teamId: string
	commented: string
	views: string
	bookmarked: string
	contentPreview: string
	companyId: string
	company: TCompany
	isPaid?: boolean
	isPinned?: boolean
}
