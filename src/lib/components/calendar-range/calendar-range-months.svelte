<script lang="ts" module>
	import type { HTMLAttributes } from "svelte/elements";
	import type { WithElementRef } from "../../utils.js";

	export type MonthsProps = WithElementRef<HTMLAttributes<HTMLDivElement>>;
</script>

<script lang="ts">
	import { cn } from "../../utils.js";
	import { calendarStyles } from "../../internal/calendar-styles.js";

	let { ref = $bindable(null), class: className, children, ...restProps }: MonthsProps = $props();
</script>

<div bind:this={ref} data-slot="calendar-range-months" class={cn(calendarStyles.months, className)} {...restProps}>
	{@render children?.()}
</div>
