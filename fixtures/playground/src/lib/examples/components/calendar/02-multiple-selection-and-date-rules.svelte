<script lang="ts">
	import { getLocalTimeZone, today, type DateValue } from "@internationalized/date";

	import * as Calendar from "$xvelte/components/calendar/index.js";

	const firstAllowedDate = today(getLocalTimeZone());
	let values = $state<DateValue[]>([]);
</script>

<Calendar.Root
	type="multiple"
	bind:value={values}
	minValue={firstAllowedDate}
	maxDays={3}
	isDateUnavailable={(date) => date.day === 15}
	calendarLabel="Choose up to three appointment dates"
/>
