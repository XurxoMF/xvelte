<script lang="ts" module>
	import { Calendar as CalendarPrimitive } from "bits-ui";

	import type { WithoutChildrenOrChild } from "../../utils.js";

	export type MonthSelectProps = WithoutChildrenOrChild<CalendarPrimitive.MonthSelectProps>;
</script>

<script lang="ts">
	import { DropdownIndicatorIcon } from "xvelte:icons";

	import { cn } from "../../utils.js";
	import { calendarStyles } from "../../internal/calendar-styles.js";

	let { ref = $bindable(null), class: className, value, onchange, ...restProps }: MonthSelectProps = $props();
</script>

<span data-slot="calendar-month-select" class={cn(calendarStyles.nativeSelect, className)}>
	<CalendarPrimitive.MonthSelect
		bind:ref
		class="absolute inset-0 bg-background opacity-0 dark:bg-popover dark:text-popover-foreground"
		{...restProps}
	>
		{#snippet child({ props, monthItems, selectedMonthItem })}
			<select {...props} {value} {onchange}>
				{#each monthItems as monthItem (monthItem.value)}
					<option value={monthItem.value} selected={value !== undefined ? monthItem.value === value : monthItem.value === selectedMonthItem.value}>
						{monthItem.label}
					</option>
				{/each}
			</select>
			<span class={calendarStyles.nativeSelectLabel} aria-hidden="true">
				{monthItems.find((item) => item.value === value)?.label || selectedMonthItem.label}
				<DropdownIndicatorIcon class="size-4" />
			</span>
		{/snippet}
	</CalendarPrimitive.MonthSelect>
</span>
