<script lang="ts" module>
	import type { HTMLAttributes } from "svelte/elements";
	import type { WithElementRef } from "../../utils.js";

	export type MonthsProps = WithElementRef<HTMLAttributes<HTMLDivElement>>;
</script>

<script lang="ts">
	import { cn } from "../../utils.js";

	let { ref = $bindable(null), class: className, children, ...restProps }: MonthsProps = $props();
</script>

<div bind:this={ref} data-slot="calendar-range-months" class={cn("relative flex w-full flex-col gap-4 md:flex-row", className)} {...restProps}>
	{@render children?.()}
</div>
