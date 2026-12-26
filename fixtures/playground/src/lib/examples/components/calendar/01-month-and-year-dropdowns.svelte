<script lang="ts">
	import { CalendarDate, type DateValue } from "@internationalized/date";

	import * as Calendar from "$xvelte/components/calendar/index.js";

	let value = $state<DateValue | undefined>(new CalendarDate(2026, 8, 13));
</script>

<Calendar.Root
	type="single"
	bind:value
	captionLayout="dropdown"
	years={Array.from({ length: 101 }, (_, index) => 2026 - index)}
	calendarLabel="Date of birth"
/>
<p class="mt-3 text-sm">Selected: {value?.toString() ?? "None"}</p>
