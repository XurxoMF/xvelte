<script lang="ts" module>
	import { Calendar as CalendarPrimitive } from "bits-ui";

	export type HeaderProps = CalendarPrimitive.HeaderProps;
</script>

<script lang="ts">
	import { cn } from "../../utils.js";
	import { calendarStyles } from "../../internal/calendar-styles.js";

	let { ref = $bindable(null), class: className, ...restProps }: HeaderProps = $props();
</script>

<CalendarPrimitive.Header bind:ref data-slot="calendar-header" class={cn(calendarStyles.header, className)} {...restProps} />
