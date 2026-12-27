<script lang="ts" module>
	import { Calendar as CalendarPrimitive } from "bits-ui";

	export type HeadingProps = CalendarPrimitive.HeadingProps;
</script>

<script lang="ts">
	import { cn } from "../../utils.js";
	import { calendarStyles } from "../../internal/calendar-styles.js";

	let { ref = $bindable(null), class: className, ...restProps }: HeadingProps = $props();
</script>

<CalendarPrimitive.Heading bind:ref data-slot="calendar-heading" class={cn(calendarStyles.heading, className)} {...restProps} />
