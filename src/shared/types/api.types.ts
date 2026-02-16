export enum TApiSortOrder {
	Ascending = "ASC",
	Descending = "DESC",
}

export enum TApiFilterOperator {
	Include = "IN",
	Like = "LIKE",
	Exclude = "NOT_IN",
	Equals = "EQUAL",
	All = "ALL",
	LessOrEqual = "LESS_OR_EQUAL",
	MoreOrEqual = "MORE_OR_EQUAL",
}

export type TApiListCursor = {
	cursorNext: any
	cursorPrevious: any
}
