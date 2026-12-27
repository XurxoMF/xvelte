<script lang="ts" module>
	import type { HTMLAttributes } from "svelte/elements";
	import type { WithElementRef } from "../../utils.js";

	export type NavProps = WithElementRef<HTMLAttributes<HTMLElement>>;
</script>

<script lang="ts">
	import { cn } from "../../utils.js";
	import { calendarStyles } from "../../internal/calendar-styles.js";

	let { ref = $bindable(null), class: className, children, ...restProps }: NavProps = $props();
</script>

<nav {...restProps} bind:this={ref} data-slot="calendar-range-nav" class={cn(calendarStyles.nav, className)}>
	{@render children?.()}
</nav>
