<script lang="ts" module>
	import { Calendar as CalendarPrimitive } from "bits-ui";

	import type { WithoutChildrenOrChild } from "../../utils.js";

	export type YearSelectProps = WithoutChildrenOrChild<CalendarPrimitive.YearSelectProps>;
</script>

<script lang="ts">
	import { DropdownIndicatorIcon } from "xvelte:icons";

	import { cn } from "../../utils.js";
	import { calendarStyles } from "../../internal/calendar-styles.js";

	let { ref = $bindable(null), class: className, value, ...restProps }: YearSelectProps = $props();
</script>

<span data-slot="calendar-year-select" class={cn(calendarStyles.nativeSelect, className)}>
	<CalendarPrimitive.YearSelect bind:ref class="absolute inset-0 opacity-0 dark:bg-popover dark:text-popover-foreground" {...restProps}>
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
	</CalendarPrimitive.YearSelect>
</span>
