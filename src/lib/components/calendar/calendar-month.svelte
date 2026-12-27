<script lang="ts" module>
	import type { HTMLAttributes } from "svelte/elements";
	import type { WithElementRef } from "../../utils.js";

	export type MonthProps = WithElementRef<HTMLAttributes<HTMLElement>>;
</script>

<script lang="ts">
	import { cn } from "../../utils.js";
	import { calendarStyles } from "../../internal/calendar-styles.js";

	let { ref = $bindable(null), class: className, children, ...restProps }: MonthProps = $props();
</script>

<div {...restProps} bind:this={ref} data-slot="calendar-month" class={cn(calendarStyles.month, "gap-4", className)}>
	{@render children?.()}
</div>
