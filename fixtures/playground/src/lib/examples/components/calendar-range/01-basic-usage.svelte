<script lang="ts">
	import { getLocalTimeZone, today } from "@internationalized/date";
	import type { DateRange } from "bits-ui";

	import * as CalendarRange from "$xvelte/components/calendar-range/index.js";

	const start = today(getLocalTimeZone());
	let value = $state<DateRange>({
		start,
		end: start.add({ days: 6 })
	});
</script>

<CalendarRange.Root bind:value calendarLabel="Travel dates" class="w-full rounded-lg border shadow-sm" />

<p class="mt-2 text-sm">
	{value.start?.toString() ?? "No start date"} – {value.end?.toString() ?? "No end date"}
</p>
