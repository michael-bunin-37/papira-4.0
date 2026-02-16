import * as React from "react"

import {cn} from "@/shared/helpers/common.helpers"
import {ButtonProps, buttonVariants} from "@/shared/ui/button"
import {IoChevronBack, IoChevronForward, IoEllipsisHorizontalOutline} from "react-icons/io5"

const Pagination = ({
	className,
	total,
	page,
	pageSize,
	onChange,
	...props
}: {
	className?: string
	total: number
	page: number
	pageSize: number
	onChange: (page: number) => void
}) => {
	const totalPages = Math.ceil(total / pageSize)

	const hasPreviousPage = page > 1
	const hasNextPage = page < totalPages

	const onChangePage = (e: React.MouseEvent<HTMLDivElement>, p: number) => {
		e.preventDefault()
		e.stopPropagation()
		onChange(p)
	}

	// Generate page numbers to display
	const getPageNumbers = () => {
		const pageNumbers: (number | "ellipsis")[] = []

		if (totalPages <= 7) {
			// Show all pages if total is 7 or less
			for (let i = 1; i <= totalPages; i++) {
				pageNumbers.push(i)
			}
		} else {
			// Always show first page
			pageNumbers.push(1)

			if (page <= 4) {
				// Near the beginning: show 1, 2, 3, 4, 5, ..., last
				for (let i = 2; i <= 5; i++) {
					pageNumbers.push(i)
				}
				pageNumbers.push("ellipsis")
				pageNumbers.push(totalPages)
			} else if (page >= totalPages - 3) {
				// Near the end: show 1, ..., last-4, last-3, last-2, last-1, last
				pageNumbers.push("ellipsis")
				for (let i = totalPages - 4; i <= totalPages; i++) {
					pageNumbers.push(i)
				}
			} else {
				// In the middle: show 1, ..., page-1, page, page+1, ..., last
				pageNumbers.push("ellipsis")
				for (let i = page - 1; i <= page + 1; i++) {
					pageNumbers.push(i)
				}
				pageNumbers.push("ellipsis")
				pageNumbers.push(totalPages)
			}
		}

		return pageNumbers
	}

	const pages = getPageNumbers()

	return (
		<div
			role="navigation"
			aria-label="pagination"
			className={cn("flex w-full", className)}
			{...props}>
			<PaginationContent>
				<PaginationItem className={cn(!hasPreviousPage && "pointer-events-none opacity-50")}>
					<PaginationPrevious onClick={(e) => onChangePage(e, page - 1)} />
				</PaginationItem>

				{pages.map((p, index) => (
					<PaginationItem key={typeof p === "number" ? p : `ellipsis-${index}`}>
						{p === "ellipsis" ? (
							<PaginationEllipsis />
						) : (
							<PaginationLink
								isActive={p === page}
								onClick={(e) => onChangePage(e, p)}>
								{p}
							</PaginationLink>
						)}
					</PaginationItem>
				))}

				<PaginationItem className={cn(!hasNextPage && "pointer-events-none opacity-50")}>
					<PaginationNext onClick={(e) => onChangePage(e, page + 1)} />
				</PaginationItem>
			</PaginationContent>
		</div>
	)
}
Pagination.displayName = "Pagination"

const PaginationContent = React.forwardRef<HTMLUListElement, React.ComponentProps<"ul">>(
	({className, ...props}, ref) => (
		<ul
			ref={ref}
			className={cn("flex flex-row items-center gap-1", className)}
			{...props}
		/>
	),
)
PaginationContent.displayName = "PaginationContent"

const PaginationItem = React.forwardRef<HTMLLIElement, React.ComponentProps<"li">>(
	({className, ...props}, ref) => (
		<li
			ref={ref}
			className={cn("", className)}
			{...props}
		/>
	),
)

PaginationItem.displayName = "PaginationItem"

type PaginationLinkProps = {
	isActive?: boolean
} & Pick<ButtonProps, "size"> &
	React.ComponentProps<"div">

const PaginationLink = ({className, isActive, size = "icon", ...props}: PaginationLinkProps) => (
	<div
		role="button"
		aria-current={isActive ? "page" : undefined}
		className={cn(
			buttonVariants({
				variant: isActive ? "outline" : "ghost",
				size,
			}),
			"font-medium",
			className,
		)}
		{...props}
	/>
)
PaginationLink.displayName = "PaginationLink"

const PaginationPrevious = ({className, ...props}: React.ComponentProps<typeof PaginationLink>) => (
	<PaginationLink
		aria-label="Go to previous page"
		size="default"
		className={cn("gap-1 pl-2.5", className)}
		{...props}>
		<IoChevronBack size={16} />
	</PaginationLink>
)
PaginationPrevious.displayName = "PaginationPrevious"

const PaginationNext = ({className, ...props}: React.ComponentProps<typeof PaginationLink>) => (
	<PaginationLink
		aria-label="Go to next page"
		size="default"
		className={cn("gap-1 pr-2.5", className)}
		{...props}>
		<IoChevronForward size={16} />
	</PaginationLink>
)
PaginationNext.displayName = "PaginationNext"

const PaginationEllipsis = ({className, ...props}: React.ComponentProps<"span">) => (
	<span
		aria-hidden
		className={cn("flex h-9 w-9 items-center justify-center", className)}
		{...props}>
		<IoEllipsisHorizontalOutline size={14} />
		<span className="sr-only">More pages</span>
	</span>
)
PaginationEllipsis.displayName = "PaginationEllipsis"

export {
	Pagination,
	PaginationContent,
	PaginationEllipsis,
	PaginationItem,
	PaginationLink,
	PaginationNext,
	PaginationPrevious,
}
