<script lang="ts" module>
	import { RangeCalendar as RangeCalendarPrimitive } from "bits-ui";

	import * as Button from "../button/index.js";

	export type NextButtonProps = RangeCalendarPrimitive.NextButtonProps & {
		variant?: Button.RootVariants | undefined;
	};
</script>

<script lang="ts">
	import { CalendarNextIcon } from "xvelte:icons";

	import { cn } from "../../utils.js";
	import { calendarStyles } from "../../internal/calendar-styles.js";

	let { ref = $bindable(null), class: className, children, variant = "ghost", ...restProps }: NextButtonProps = $props();
</script>

{#snippet Fallback()}
	<CalendarNextIcon class="size-4" />
{/snippet}

<RangeCalendarPrimitive.NextButton
	bind:ref
	data-slot="calendar-range-next-button"
	class={cn(Button.rootVariants({ variant }), calendarStyles.navButton, className)}
	{...restProps}
>
	{#if children}
		{@render children?.()}
	{:else}
		{@render Fallback()}
	{/if}
</RangeCalendarPrimitive.NextButton>
