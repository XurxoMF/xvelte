<script lang="ts" module>
	import { RangeCalendar as RangeCalendarPrimitive } from "bits-ui";

	export type HeadingProps = RangeCalendarPrimitive.HeadingProps;
</script>

<script lang="ts">
	import { cn } from "../../utils.js";

	let { ref = $bindable(null), class: className, ...restProps }: HeadingProps = $props();
</script>

<RangeCalendarPrimitive.Heading
	bind:ref
	data-slot="calendar-range-heading"
	class={cn("px-(--cell-size) text-sm font-medium", className)}
	{...restProps}
/>
