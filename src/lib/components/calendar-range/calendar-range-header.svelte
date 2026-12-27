<script lang="ts" module>
	import { RangeCalendar as RangeCalendarPrimitive } from "bits-ui";

	export type HeaderProps = RangeCalendarPrimitive.HeaderProps;
</script>

<script lang="ts">
	import { cn } from "../../utils.js";
	import { calendarStyles } from "../../internal/calendar-styles.js";

	let { ref = $bindable(null), class: className, ...restProps }: HeaderProps = $props();
</script>

<RangeCalendarPrimitive.Header bind:ref data-slot="calendar-range-header" class={cn(calendarStyles.header, className)} {...restProps} />
