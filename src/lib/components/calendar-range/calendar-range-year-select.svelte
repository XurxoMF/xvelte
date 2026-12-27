<script lang="ts" module>
	import { RangeCalendar as RangeCalendarPrimitive } from "bits-ui";

	import type { WithoutChildrenOrChild } from "../../utils.js";

	export type YearSelectProps = WithoutChildrenOrChild<RangeCalendarPrimitive.YearSelectProps>;
</script>

<script lang="ts">
	import { DropdownIndicatorIcon } from "xvelte:icons";

	import { cn } from "../../utils.js";
	import { calendarStyles } from "../../internal/calendar-styles.js";

	let { ref = $bindable(null), class: className, value, ...restProps }: YearSelectProps = $props();
</script>

<span data-slot="calendar-range-year-select" class={cn(calendarStyles.nativeSelect, className)}>
	<RangeCalendarPrimitive.YearSelect bind:ref class="absolute inset-0 opacity-0" {...restProps}>
		{#snippet child({ props, yearItems, selectedYearItem })}
			<select {...props} {value}>
				{#each yearItems as yearItem (yearItem.value)}
					<option value={yearItem.value} selected={value !== undefined ? yearItem.value === value : yearItem.value === selectedYearItem.value}>
						{yearItem.label}
					</option>
				{/each}
			</select>
			<span class={calendarStyles.nativeSelectLabel} aria-hidden="true">
				{yearItems.find((item) => item.value === value)?.label || selectedYearItem.label}
				<DropdownIndicatorIcon class="size-4" />
			</span>
		{/snippet}
	</RangeCalendarPrimitive.YearSelect>
</span>
