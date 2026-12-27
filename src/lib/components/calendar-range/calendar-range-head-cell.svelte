<script lang="ts" module>
	import { RangeCalendar as RangeCalendarPrimitive } from "bits-ui";

	export type HeadCellProps = RangeCalendarPrimitive.HeadCellProps;
</script>

<script lang="ts">
	import { cn } from "../../utils.js";
	import { calendarStyles } from "../../internal/calendar-styles.js";

	let { ref = $bindable(null), class: className, ...restProps }: HeadCellProps = $props();
</script>

<RangeCalendarPrimitive.HeadCell bind:ref data-slot="calendar-range-head-cell" class={cn(calendarStyles.headCell, className)} {...restProps} />
