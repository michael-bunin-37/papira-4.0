export enum TCompanyMemberRole {
	COMPANY_PERSON = "Учасник",
	OWNER = "Власник",
}

export type TCompanyMember = {
	userId: string
	teamRole: keyof typeof TCompanyMemberRole
	companyId: string
}

export type TCompany = {
	bannerPath: string | null
	description: string
	name: string
	logo: string
	id: string
	geoTags: string[]
	members: TCompanyMember[]
	slug: string
}
