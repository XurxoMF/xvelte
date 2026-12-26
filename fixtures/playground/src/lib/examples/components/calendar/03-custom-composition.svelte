<script lang="ts">
	import { Calendar as Primitive } from "bits-ui";
	import { CalendarDate, type DateValue } from "@internationalized/date";
	import * as Calendar from "$xvelte/components/calendar/index.js";

	let placeholder = $state<DateValue>(new CalendarDate(2026, 8, 13));
</script>

<Primitive.Root
	type="single"
	bind:placeholder
	calendarLabel="Custom calendar"
	weekdayFormat="short"
	class="group/calendar w-fit [--cell-radius:var(--radius-md)] [--cell-size:--spacing(7)]"
>
	{#snippet children({ months, weekdays })}
		<Calendar.Months>
			<Calendar.Nav>
				<Calendar.PrevButton />
				<Calendar.NextButton />
			</Calendar.Nav>
			{#each months as month (month)}
				<Calendar.Month>
					<Calendar.Header>
						<Calendar.Heading />
						<div class="flex gap-2">
							<Calendar.MonthSelect />
							<Calendar.YearSelect />
						</div>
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
</Primitive.Root>
