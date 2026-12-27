<script lang="ts" module>
	import { RangeCalendar as RangeCalendarPrimitive } from "bits-ui";

	import type { Snippet } from "svelte";
	import type { DateValue } from "@internationalized/date";
	import type { WithoutChildrenOrChild } from "../../utils.js";

	import * as Button from "../button/index.js";

	export type RootProps = WithoutChildrenOrChild<RangeCalendarPrimitive.RootProps> & {
		buttonVariant?: Button.RootVariants | undefined;
		captionLayout?: "dropdown" | "dropdown-months" | "dropdown-years" | "label" | undefined;
		months?: RangeCalendarPrimitive.MonthSelectProps["months"] | undefined;
		years?: RangeCalendarPrimitive.YearSelectProps["years"] | undefined;
		monthFormat?: RangeCalendarPrimitive.MonthSelectProps["monthFormat"] | undefined;
		yearFormat?: RangeCalendarPrimitive.YearSelectProps["yearFormat"] | undefined;
		/** Replaces the built-in layout with a composition using this root's calendar state. */
		children?:
			| Snippet<
					[
						state: Parameters<NonNullable<RangeCalendarPrimitive.RootProps["children"]>>[0] & {
							caption: Snippet<[month: DateValue, monthIndex: number]>;
						}
					]
			  >
			| undefined;
		day?: Snippet<[{ day: DateValue; outsideMonth: boolean }]> | undefined;
	};
</script>

<script lang="ts">
	import { isEqualMonth } from "@internationalized/date";

	import * as CalendarRange from "./index.js";

	import { cn } from "../../utils.js";
	import { getLocalization } from "../../localization/context.js";

	const localization = getLocalization();
	const getLocale = () => localization.locale;

	let {
		ref = $bindable(null),
		value = $bindable(),
		placeholder = $bindable(),
		weekdayFormat = "short",
		class: className,
		buttonVariant = "ghost",
		captionLayout = "label",
		locale: localeProp,
		months: monthsProp,
		years,
		monthFormat: monthFormatProp,
		yearFormat = "numeric",
		day,
		children: layout,
		disableDaysOutsideMonth = false,
		...restProps
	}: RootProps = $props();

	const locale = $derived(localeProp ?? getLocale());

	// Dropdown captions stay compact unless the consumer explicitly selects another format.
	const monthFormat = $derived.by(() => {
		if (monthFormatProp) return monthFormatProp;
		if (captionLayout.startsWith("dropdown")) return "short";
		return "long";
	});
</script>

{#snippet caption(month: DateValue, monthIndex: number)}
	<CalendarRange.Caption {captionLayout} months={monthsProp} {monthFormat} {years} {yearFormat} {month} bind:placeholder {locale} {monthIndex} />
{/snippet}

<RangeCalendarPrimitive.Root
	bind:ref
	bind:value
	bind:placeholder
	data-slot="calendar-range"
	{weekdayFormat}
	{disableDaysOutsideMonth}
	class={cn(
		"group/calendar w-fit max-w-full bg-background p-2 [--cell-radius:var(--radius-md)] [--cell-size:--spacing(7)] in-data-[slot=card-content]:bg-transparent in-data-[slot=popover-content]:bg-transparent",
		className
	)}
	{locale}
	{monthFormat}
	{yearFormat}
	{...restProps}
>
	{#snippet children({ months, weekdays })}
		{#if layout}
			{@render layout({ months, weekdays, caption })}
		{:else}
			<CalendarRange.Months>
				<CalendarRange.Nav>
					<CalendarRange.PrevButton variant={buttonVariant} />
					<CalendarRange.NextButton variant={buttonVariant} />
				</CalendarRange.Nav>
				{#each months as month, monthIndex (monthIndex)}
					<CalendarRange.Month>
						<CalendarRange.Header>
							{@render caption(month.value, monthIndex)}
						</CalendarRange.Header>

						<CalendarRange.Grid>
							<CalendarRange.GridHead>
								<CalendarRange.GridRow class="select-none">
									{#each weekdays as weekday (weekday)}
										<CalendarRange.HeadCell>
											{weekday.slice(0, 2)}
										</CalendarRange.HeadCell>
									{/each}
								</CalendarRange.GridRow>
							</CalendarRange.GridHead>
							<CalendarRange.GridBody>
								{#each month.weeks as weekDates (weekDates)}
									<CalendarRange.GridRow>
										{#each weekDates as date (date)}
											<CalendarRange.Cell {date} month={month.value}>
												{#if day}
													{@render day({
														day: date,
														outsideMonth: !isEqualMonth(date, month.value)
													})}
												{:else}
													<CalendarRange.Day />
												{/if}
											</CalendarRange.Cell>
										{/each}
									</CalendarRange.GridRow>
								{/each}
							</CalendarRange.GridBody>
						</CalendarRange.Grid>
					</CalendarRange.Month>
				{/each}
			</CalendarRange.Months>
		{/if}
	{/snippet}
</RangeCalendarPrimitive.Root>
