<script lang="ts" module>
	import { Calendar as CalendarPrimitive } from "bits-ui";

	export type GridProps = CalendarPrimitive.GridProps;
</script>

<script lang="ts">
	import { cn } from "../../utils.js";
	import { calendarStyles } from "../../internal/calendar-styles.js";

	let { ref = $bindable(null), class: className, ...restProps }: GridProps = $props();
</script>

<CalendarPrimitive.Grid bind:ref data-slot="calendar-grid" class={cn(calendarStyles.grid, className)} {...restProps} />
