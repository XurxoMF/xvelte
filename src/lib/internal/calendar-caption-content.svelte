<script lang="ts" module>
	import type { DateValue } from "@internationalized/date";
	import { Calendar as CalendarPrimitive } from "bits-ui";

	export type CalendarCaptionLayout = "dropdown" | "dropdown-months" | "dropdown-years" | "label";

	export type CaptionProps = {
		captionLayout: CalendarCaptionLayout | undefined;
		months: CalendarPrimitive.MonthSelectProps["months"];
		monthFormat: CalendarPrimitive.MonthSelectProps["monthFormat"];
		years: CalendarPrimitive.YearSelectProps["years"];
		yearFormat: CalendarPrimitive.YearSelectProps["yearFormat"];
		month: DateValue;
		placeholder: DateValue | undefined;
		locale: string;
		monthIndex: number;
	};
</script>

<script lang="ts">
	import { DateFormatter, getLocalTimeZone } from "@internationalized/date";
	import { getLocalization } from "../localization/context.js";
	import CaptionSelect from "./calendar-caption-select.svelte";

	let {
		captionLayout,
		months,
		monthFormat,
		years,
		yearFormat,
		month,
		locale,
		placeholder = $bindable(),
		monthIndex = 0,
		slotPrefix
	}: CaptionProps & { slotPrefix: "calendar" | "calendar-range" } = $props();

	const { messages } = getLocalization();

	const monthLabel = $derived(
		typeof monthFormat === "function"
			? monthFormat(month.month)
			: new DateFormatter(locale, { month: monthFormat }).format(month.toDate(getLocalTimeZone()))
	);
	const yearLabel = $derived(
		typeof yearFormat === "function"
			? yearFormat(month.year)
			: new DateFormatter(locale, { year: yearFormat }).format(month.toDate(getLocalTimeZone()))
	);

	/** Keep the edited caption at its current position in a multi-month view. */
	function changeCaption(fields: { month?: number; year?: number }) {
		if (!placeholder) return;
		placeholder = placeholder.set({ year: month.year, month: month.month, ...fields }).subtract({ months: monthIndex });
	}
</script>

{#snippet MonthMenu()}
	<CalendarPrimitive.MonthSelect {months} {monthFormat}>
		{#snippet child({ props, monthItems })}
			<CaptionSelect
				items={monthItems}
				value={month.month}
				label={messages.xvelte_calendar_select_month()}
				valueLabel={monthLabel}
				disabled={Boolean(props.disabled)}
				slotName={`${slotPrefix}-month-select`}
				onchange={(month) => changeCaption({ month })}
			/>
		{/snippet}
	</CalendarPrimitive.MonthSelect>
{/snippet}

{#snippet YearMenu()}
	<CalendarPrimitive.YearSelect {years} {yearFormat}>
		{#snippet child({ props, yearItems })}
			<CaptionSelect
				items={yearItems}
				value={month.year}
				label={messages.xvelte_calendar_select_year()}
				valueLabel={yearLabel}
				disabled={Boolean(props.disabled)}
				slotName={`${slotPrefix}-year-select`}
				onchange={(year) => changeCaption({ year })}
			/>
		{/snippet}
	</CalendarPrimitive.YearSelect>
{/snippet}

{#if captionLayout === "dropdown"}
	{@render MonthMenu()}
	{@render YearMenu()}
{:else if captionLayout === "dropdown-months"}
	{@render MonthMenu()}
	{yearLabel}
{:else if captionLayout === "dropdown-years"}
	{monthLabel}
	{@render YearMenu()}
{:else}
	{monthLabel} {yearLabel}
{/if}
