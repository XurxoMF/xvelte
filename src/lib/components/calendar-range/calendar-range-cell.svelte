<script lang="ts" module>
	import { RangeCalendar as RangeCalendarPrimitive } from "bits-ui";

	export type CellProps = RangeCalendarPrimitive.CellProps;
</script>

<script lang="ts">
	import { cn } from "../../utils.js";
	import { calendarStyles } from "../../internal/calendar-styles.js";

	let { ref = $bindable(null), class: className, ...restProps }: CellProps = $props();
</script>

<RangeCalendarPrimitive.Cell
	bind:ref
	data-slot="calendar-range-cell"
	class={cn(
		calendarStyles.cell,
		"has-data-range-end:rounded-e-(--cell-radius) has-data-range-middle:rounded-none has-data-range-middle:bg-accent has-data-range-start:rounded-s-(--cell-radius) has-data-selected:bg-accent dark:has-data-range-end:hover:bg-accent dark:has-data-range-middle:hover:bg-accent/50 dark:has-data-range-start:hover:bg-accent",
		className
	)}
	{...restProps}
/>
