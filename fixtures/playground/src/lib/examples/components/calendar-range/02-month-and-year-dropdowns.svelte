<script lang="ts">
	import * as CalendarRange from "$xvelte/components/calendar-range/index.js";
</script>

<CalendarRange.Root captionLayout="dropdown" years={Array.from({ length: 11 }, (_, index) => 2026 + index)} calendarLabel="Project period" />
