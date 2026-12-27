<script lang="ts" module>
	import { Calendar as CalendarPrimitive } from "bits-ui";

	export type HeadCellProps = CalendarPrimitive.HeadCellProps;
</script>

<script lang="ts">
	import { cn } from "../../utils.js";
	import { calendarStyles } from "../../internal/calendar-styles.js";

	let { ref = $bindable(null), class: className, ...restProps }: HeadCellProps = $props();
</script>

<CalendarPrimitive.HeadCell bind:ref data-slot="calendar-head-cell" class={cn(calendarStyles.headCell, className)} {...restProps} />
