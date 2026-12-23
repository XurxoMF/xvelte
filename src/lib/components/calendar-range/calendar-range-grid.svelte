<script lang="ts" module>
	import { RangeCalendar as RangeCalendarPrimitive } from "bits-ui";

	export type GridProps = RangeCalendarPrimitive.GridProps;
</script>

<script lang="ts">
	import { cn } from "../../utils.js";

	let { ref = $bindable(null), class: className, ...restProps }: GridProps = $props();
</script>

<RangeCalendarPrimitive.Grid
	bind:ref
	data-slot="calendar-range-grid"
	class={cn("mt-4 w-full table-fixed border-separate border-spacing-x-0 border-spacing-y-1", className)}
	{...restProps}
/>
