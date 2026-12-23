<script lang="ts" module>
	import type { HTMLAttributes } from "svelte/elements";
	import type { WithElementRef } from "../../utils.js";

	export type H6Props = WithElementRef<HTMLAttributes<HTMLHeadingElement>>;
</script>

<script lang="ts">
	import { cn } from "../../utils.js";

	let { ref = $bindable(null), class: className, children, ...restProps }: H6Props = $props();
</script>

<h6 data-slot="typography-h6" class={cn("scroll-m-20 text-base font-semibold tracking-tight", className)} bind:this={ref} {...restProps}>
	{@render children?.()}
</h6>
