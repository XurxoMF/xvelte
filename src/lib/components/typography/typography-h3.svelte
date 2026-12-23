<script lang="ts" module>
	import type { HTMLAttributes } from "svelte/elements";
	import type { WithElementRef } from "../../utils.js";

	export type H3Props = WithElementRef<HTMLAttributes<HTMLHeadingElement>>;
</script>

<script lang="ts">
	import { cn } from "../../utils.js";

	let { ref = $bindable(null), class: className, children, ...restProps }: H3Props = $props();
</script>

<h3 data-slot="typography-h3" class={cn("scroll-m-20 text-2xl font-semibold tracking-tight", className)} bind:this={ref} {...restProps}>
	{@render children?.()}
</h3>
