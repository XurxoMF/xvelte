<script lang="ts" module>
	import type { HTMLAttributes } from "svelte/elements";
	import type { WithElementRef } from "../../utils.js";

	export type NavProps = WithElementRef<HTMLAttributes<HTMLElement>>;
</script>

<script lang="ts">
	import { cn } from "../../utils.js";

	let { ref = $bindable(null), class: className, children, ...restProps }: NavProps = $props();
</script>

<nav
	{...restProps}
	bind:this={ref}
	data-slot="calendar-range-nav"
	class={cn("pointer-events-none absolute inset-x-0 top-0 flex w-full items-center justify-between gap-1 *:pointer-events-auto", className)}
>
	{@render children?.()}
</nav>
