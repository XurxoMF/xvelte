<script lang="ts" module>
	import { RangeCalendar as RangeCalendarPrimitive } from "bits-ui";

	export type GridProps = RangeCalendarPrimitive.GridProps;
</script>

<script lang="ts">
	import { cn } from "../../utils.js";
	import { calendarStyles } from "../../internal/calendar-styles.js";

	let { ref = $bindable(null), class: className, ...restProps }: GridProps = $props();
</script>

<RangeCalendarPrimitive.Grid bind:ref data-slot="calendar-range-grid" class={cn("mt-4", calendarStyles.grid, className)} {...restProps} />
