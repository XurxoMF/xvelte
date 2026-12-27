<script lang="ts" module>
	import { RangeCalendar as RangeCalendarPrimitive } from "bits-ui";

	export type DayProps = RangeCalendarPrimitive.DayProps;
</script>

<script lang="ts">
	import { cn } from "../../utils.js";
	import { calendarStyles } from "../../internal/calendar-styles.js";

	let { ref = $bindable(null), class: className, ...restProps }: DayProps = $props();
</script>

<RangeCalendarPrimitive.Day
	bind:ref
	data-slot="calendar-range-day"
	class={cn(
		calendarStyles.day,
		calendarStyles.dayHover,
		"data-range-middle:rounded-none",
		calendarStyles.dayToday,
		// range Start
		"data-range-start:bg-primary data-range-start:text-primary-foreground data-range-start:hover:text-foreground",
		// range End
		"data-range-end:bg-primary data-range-end:text-primary-foreground data-range-end:hover:text-foreground",
		// Outside months
		calendarStyles.dayOutsideMonth,
		// Disabled
		calendarStyles.dayDisabled,
		// Unavailable
		"data-unavailable:line-through",
		"dark:data-range-middle:hover:bg-accent/0",
		// focus
		calendarStyles.dayFocus,
		// inner spans
		calendarStyles.dayLabel,
		className
	)}
	{...restProps}
/>
