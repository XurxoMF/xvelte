<script lang="ts">
	import { CalendarDate, type DateValue } from "@internationalized/date";
	import * as Calendar from "$xvelte/components/calendar/index.js";

	let placeholder = $state<DateValue>(new CalendarDate(2026, 8, 13));
</script>

<Calendar.Root type="single" bind:placeholder captionLayout="dropdown" calendarLabel="Custom calendar">
	{#snippet children({ months, weekdays, caption })}
		<Calendar.Months>
			<Calendar.Nav>
				<Calendar.PrevButton />
				<Calendar.NextButton />
			</Calendar.Nav>
			{#each months as month, monthIndex (monthIndex)}
				<Calendar.Month>
					<Calendar.Header>
						{@render caption(month.value, monthIndex)}
					</Calendar.Header>
					<Calendar.Grid>
						<Calendar.GridHead>
							<Calendar.GridRow class="select-none">
								{#each weekdays as weekday, index (index)}
									<Calendar.HeadCell>
										{weekday.slice(0, 2)}
									</Calendar.HeadCell>
								{/each}
							</Calendar.GridRow>
						</Calendar.GridHead>
						<Calendar.GridBody>
							{#each month.weeks as weekDates (weekDates)}
								<Calendar.GridRow>
									{#each weekDates as date (date)}
										<Calendar.Cell {date} month={month.value}>
											<Calendar.Day />
										</Calendar.Cell>
									{/each}
								</Calendar.GridRow>
							{/each}
						</Calendar.GridBody>
					</Calendar.Grid>
				</Calendar.Month>
			{/each}
		</Calendar.Months>
	{/snippet}
</Calendar.Root>
