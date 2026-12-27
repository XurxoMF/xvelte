<script lang="ts" module>
	import { Calendar as CalendarPrimitive } from "bits-ui";

	export type DayProps = CalendarPrimitive.DayProps;
</script>

<script lang="ts">
	import { cn } from "../../utils.js";
	import { calendarStyles } from "../../internal/calendar-styles.js";

	let { ref = $bindable(null), class: className, ...restProps }: DayProps = $props();
</script>

<CalendarPrimitive.Day
	bind:ref
	data-slot="calendar-day"
	class={cn(
		calendarStyles.day,
		"[&:last-child[data-selected=true]_button]:rounded-r-(--cell-radius)",
		calendarStyles.dayHover,
		calendarStyles.dayToday,
		"data-selected:bg-primary data-selected:text-primary-foreground data-selected:hover:text-foreground",
		// Outside months
		calendarStyles.dayOutsideMonth,
		// Disabled
		calendarStyles.dayDisabled,
		// Unavailable
		"data-unavailable:text-muted-foreground data-unavailable:line-through",
		// focus
		calendarStyles.dayFocus,
		// inner spans
		calendarStyles.dayLabel,
		className
	)}
	{...restProps}
/>
