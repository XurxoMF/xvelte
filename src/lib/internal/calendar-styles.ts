/** Shared layout and state styles for the single and range calendars. */
export const calendarStyles = {
	root: "group/calendar w-fit max-w-full bg-background p-2 [--cell-radius:var(--radius-md)] [--cell-size:--spacing(7)] in-data-[slot=card-content]:bg-transparent in-data-[slot=popover-content]:bg-transparent",
	months: "relative flex w-full flex-col gap-4 md:flex-row",
	month: "flex min-w-[calc(var(--cell-size)*7)] flex-1 flex-col",
	header: "flex h-(--cell-size) w-full items-center justify-center gap-1.5 text-sm font-medium",
	heading: "px-(--cell-size) text-sm font-medium",
	nav: "pointer-events-none absolute inset-x-0 top-0 flex w-full items-center justify-between gap-1 *:pointer-events-auto",
	navButton: "size-(--cell-size) bg-transparent p-0 select-none disabled:opacity-50 rtl:rotate-180",
	grid: "w-full table-fixed border-separate border-spacing-x-0 border-spacing-y-1",
	headCell: "w-1/7 rounded-md text-[0.8rem] font-normal text-muted-foreground",
	cell: "relative h-(--cell-size) w-1/7 p-0 text-center text-sm focus-within:z-20",
	day: "flex h-(--cell-size) w-full min-w-(--cell-size) flex-col items-center justify-center gap-1 rounded-(--cell-radius) p-0 leading-none font-normal whitespace-nowrap select-none",
	dayHover: "not-data-selected:hover:bg-accent/50 not-data-selected:hover:text-accent-foreground",
	dayToday:
		"[&[data-today]:not([data-selected])]:bg-accent [&[data-today]:not([data-selected])]:text-accent-foreground [&[data-today][data-disabled]]:text-muted-foreground",
	dayOutsideMonth:
		"[&[data-outside-month]:not([data-selected])]:text-muted-foreground [&[data-outside-month]:not([data-selected])]:hover:text-accent-foreground",
	dayDisabled: "data-disabled:pointer-events-none data-disabled:text-muted-foreground data-disabled:opacity-50",
	dayFocus: "focus:relative focus:border-ring focus:ring-ring/50",
	dayLabel: "[&>span]:text-xs [&>span]:opacity-70",
	nativeSelect: "relative flex rounded-md border border-input shadow-xs has-focus:border-ring has-focus:ring-3 has-focus:ring-ring/50",
	nativeSelectLabel:
		"flex h-(--cell-size) items-center gap-1 rounded-md ps-2 pe-1 text-sm font-medium select-none [&>svg]:size-3.5 [&>svg]:text-muted-foreground"
};
