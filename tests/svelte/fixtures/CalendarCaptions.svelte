<script lang="ts">
	import { parseDate } from "@internationalized/date";
	import * as Calendar from "../../../src/lib/components/calendar/index.js";
	import * as CalendarRange from "../../../src/lib/components/calendar-range/index.js";

	let placeholder = $state(parseDate("2026-03-10"));
	let twoMonths = $state(parseDate("2026-12-10"));
	let rangeMonth = $state(parseDate("2026-12-10"));
	const layouts = ["dropdown", "dropdown-years"] as const;
	let yearCaptionMonths = $state({
		dropdown: parseDate("2026-03-10"),
		"dropdown-years": parseDate("2026-03-10")
	});
</script>

<section id="month-caption">
	<Calendar.Root
		type="single"
		bind:placeholder
		captionLayout="dropdown-months"
		locale="en-US"
		monthFormat={(month) => `Month ${month}`}
		yearFormat={(year) => `Year ${year}`}
	/>
	<output>{placeholder.toString()}</output>
</section>
{#each layouts as layout (layout)}
	<section id={layout}>
		<Calendar.Root
			type="single"
			bind:placeholder={yearCaptionMonths[layout]}
			captionLayout={layout}
			locale="en-US"
			years={[2025, 2026, 2027]}
			monthFormat={(month) => `Month ${month}`}
			yearFormat={(year) => `Year ${year}`}
		/>
		<output>{yearCaptionMonths[layout].toString()}</output>
	</section>
{/each}
<section id="range-caption">
	<CalendarRange.Root
		bind:placeholder={rangeMonth}
		captionLayout="dropdown-years"
		locale="en-US"
		years={[2025, 2026, 2027]}
		yearFormat={(year) => `Year ${year}`}
	/>
	<output>{rangeMonth.toString()}</output>
</section>

<section id="two-months">
	<Calendar.Root type="single" bind:placeholder={twoMonths} numberOfMonths={2} captionLayout="dropdown" locale="en-US" years={[2026, 2027, 2028]} />
	<output>{twoMonths.toString()}</output>
</section>
