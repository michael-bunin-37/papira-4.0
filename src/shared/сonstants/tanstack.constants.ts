export const QUERY_STALE_TIME = 1000 * 60 * 10 // 10 minutes
export const QUERY_GC_TIME = 1000 * 60 * 30 // 30 minutes

export const QUERY_CLIENT_IDB_PERISISTER_KEY = "persisted-tanstack-query-client"
export const QUERY_CLIENT_IDB_PERISISTER_THROTTLE_TIME = 1000
export const QUERY_CLIENT_IDB_PERISISTER_BUSTER = `${QUERY_CLIENT_IDB_PERISISTER_KEY}-1`
export const QUERY_CLIENT_IDB_PERISISTER_MAX_AGE = 1000 * 60 * 60 * 24 * 7 // 7 days

export const DEHYDRATE_QUERY_KEYS = {} as const

export const QUERY_KEYS = {
	...DEHYDRATE_QUERY_KEYS,
	ARTICLE: "article",
	ARTICLE_RESOURCE: "article-resource",
	COMPANY: "company",
	TAG: "tag",

	FILE: "file",
}
