<script lang="ts">
	import { parseDate } from "@internationalized/date";
	import type { DateValue } from "@internationalized/date";
	import type { DateRange } from "bits-ui";
	import * as ButtonHold from "../../../src/lib/components/button-hold/index.js";
	import * as Calendar from "../../../src/lib/components/calendar/index.js";
	import * as CalendarRange from "../../../src/lib/components/calendar-range/index.js";
	import * as Compare from "../../../src/lib/components/compare-slider/index.js";
	import * as DateStrip from "../../../src/lib/components/date-strip/index.js";
	import * as FileDropZone from "../../../src/lib/components/file-drop-zone/index.js";
	import * as InputPhone from "../../../src/lib/components/input-phone/index.js";
	import * as Knob from "../../../src/lib/components/knob/index.js";
	import * as PointPicker from "../../../src/lib/components/point-picker/index.js";
	import * as Rating from "../../../src/lib/components/star-rating/index.js";

	const start = parseDate("2026-03-10");
	let selected = $state<DateValue | undefined>(start);
	let range = $state<DateRange>({ start, end: start.add({ days: 2 }) });
	let strip = $state<DateValue>();
	let phone = $state("");
	let country = $state<InputPhone.RootProps["country"]>("ES");
	let phoneDetails = $state<InputPhone.InputPhoneDetails | null>(null);
	let phoneRequired = $state(false);
	let phoneDisabled = $state(false);
	let validPhone = $state(false);
	let knob = $state(20);
	let showKnob = $state(true);
	let knobChanges = $state(0);
	let point = $state({ x: 4, y: 6 });
	let compare = $state(50);
	let rating = $state(2);
	let holds = $state(0);
	let uploads = $state<string[]>([]);
	let rejections = $state<string[]>([]);
</script>

<section id="date">
	<Calendar.Root
		type="single"
		bind:value={selected}
		calendarLabel="Booking date"
		locale="en-US"
		minValue={start}
		maxValue={parseDate("2026-04-15")}
		isDateDisabled={(date) => date.day === 13}
	/>
	<output>{selected?.toString()}</output>
</section>
<section id="range">
	<CalendarRange.Root bind:value={range} calendarLabel="Booking range" locale="en-US" />
	<output>{range.start?.toString()}:{range.end?.toString()}</output>
</section>
<section id="date-strip">
	<DateStrip.Root daysToShow={3} locale="en-GB" bind:value={strip} isDateDisabled={(date) => date.day === 11}>
		{#snippet children({ date })}<DateStrip.Item {date} />{/snippet}
	</DateStrip.Root>
	<output>{strip?.toString()}</output>
</section>
<section id="phone">
	<InputPhone.Root
		bind:country
		allowedCountries={["ES", "GB"]}
		bind:value={phone}
		bind:valid={validPhone}
		bind:details={phoneDetails}
		required={phoneRequired}
		disabled={phoneDisabled}
	>
		<InputPhone.CountrySelector id="phone-country" />
		<InputPhone.Input id="phone-input" aria-label="Phone number" />
	</InputPhone.Root>
	<output>{phone}:{validPhone}</output>
	<span data-country>{country}</span>
	<span data-phone-error>{phoneDetails?.error}</span>
	<span data-phone-uri>{phoneDetails?.uri}</span>
	<button id="use-spain" type="button" onclick={() => (country = "ES")}>Select Spain</button>
	<button id="require-phone" type="button" onclick={() => (phoneRequired = true)}>Require phone</button>
	<button id="disable-phone" type="button" onclick={() => (phoneDisabled = true)}>Disable phone</button>
</section>
<section id="knob">
	{#if showKnob}
		<Knob.Root bind:value={knob} min={10} max={40} step={5} label="Volume" onValueChange={() => knobChanges++} />
	{/if}
	<output>{knob}</output>
	<span data-knob-changes>{knobChanges}</span>
	<button id="remove-knob" type="button" onclick={() => (showKnob = false)}>Remove knob</button>
</section>
<section id="point">
	<PointPicker.Root bind:value={point} minX={0} maxX={10} minY={0} maxY={10} stepX={2} stepY={2} showValue label="Coordinates" />
	<output>{point.x},{point.y}</output>
</section>
<section id="compare">
	<Compare.Root bind:value={compare}>
		<Compare.Item target="first">Before</Compare.Item>
		<Compare.Item target="second">After</Compare.Item>
		<Compare.Handle />
	</Compare.Root>
	<output>{compare}</output>
</section>
<section id="rating">
	<Rating.Root bind:value={rating} max={4} aria-label="Rating">
		{#snippet children({ items })}
			{#each items as item (item.index)}<Rating.Star index={item.index} state={item.state} />{/each}
		{/snippet}
	</Rating.Root>
	<output>{rating}</output>
</section>
<section id="hold">
	<ButtonHold.Root id="hold-control" duration={100} onComplete={() => holds++}>Hold to confirm</ButtonHold.Root>
	<output>{holds}</output>
</section>
<section id="upload">
	<FileDropZone.Root
		id="drop-file"
		accept="image/*,.pdf"
		maxFileSize={4}
		maxFiles={3}
		fileCount={0}
		onUpload={async (items) => {
			uploads = items.map((item) => item.name);
		}}
		onFileRejected={({ file, reason }) => rejections.push(`${file.name}: ${reason}`)}
	>
		<FileDropZone.Trigger />
	</FileDropZone.Root>
	<output data-value="uploads">{uploads.join(",")}</output>
	<output data-value="rejections">{rejections.join(";")}</output>
</section>
