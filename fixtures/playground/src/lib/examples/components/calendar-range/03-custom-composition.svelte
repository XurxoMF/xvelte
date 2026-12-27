<script lang="ts">
	import { CalendarDate, type DateValue } from "@internationalized/date";
	import * as CalendarRange from "$xvelte/components/calendar-range/index.js";

	let placeholder = $state<DateValue>(new CalendarDate(2026, 8, 13));
</script>

<CalendarRange.Root bind:placeholder captionLayout="dropdown" calendarLabel="Custom calendar">
	{#snippet children({ months, weekdays, caption })}
		<CalendarRange.Months>
			<CalendarRange.Nav>
				<CalendarRange.PrevButton />
				<CalendarRange.NextButton />
			</CalendarRange.Nav>
			{#each months as month, monthIndex (monthIndex)}
				<CalendarRange.Month>
					<CalendarRange.Header>
						{@render caption(month.value, monthIndex)}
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
</CalendarRange.Root>
