<script lang="ts">
	import { getLocalTimeZone, type DateValue } from "@internationalized/date";

	import * as DateStrip from "$xvelte/components/date-strip/index.js";

	const timeZone = getLocalTimeZone();

	function isWeekend(date: DateValue) {
		const day = date.toDate(timeZone).getDay();
		return day === 0 || day === 6;
	}
</script>

<DateStrip.Root isDateDisabled={isWeekend}>
	{#snippet children({ date })}
		<DateStrip.Item {date} />
	{/snippet}
</DateStrip.Root>
