<script lang="ts">
	import { RangeCalendar as Primitive } from "bits-ui";
	import { CalendarDate, type DateValue } from "@internationalized/date";
	import * as CalendarRange from "$xvelte/components/calendar-range/index.js";

	let placeholder = $state<DateValue>(new CalendarDate(2026, 8, 13));
</script>

<Primitive.Root
	bind:placeholder
	calendarLabel="Custom calendar"
	weekdayFormat="short"
	class="group/calendar w-fit [--cell-radius:var(--radius-md)] [--cell-size:--spacing(7)]"
>
	{#snippet children({ months, weekdays })}
		<CalendarRange.Months>
			<CalendarRange.Nav>
				<CalendarRange.PrevButton />
				<CalendarRange.NextButton />
			</CalendarRange.Nav>
			{#each months as month (month)}
				<CalendarRange.Month>
					<CalendarRange.Header>
						<CalendarRange.Heading />
						<div class="flex gap-2">
							<CalendarRange.MonthSelect />
							<CalendarRange.YearSelect />
						</div>
					</CalendarRange.Header>

					<CalendarRange.Grid>
						<CalendarRange.GridHead>
							<CalendarRange.GridRow class="select-none">
								{#each weekdays as weekday, index (index)}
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
											<CalendarRange.Day />
										</CalendarRange.Cell>
									{/each}
								</CalendarRange.GridRow>
							{/each}
						</CalendarRange.GridBody>
					</CalendarRange.Grid>
				</CalendarRange.Month>
			{/each}
		</CalendarRange.Months>
	{/snippet}
</Primitive.Root>
