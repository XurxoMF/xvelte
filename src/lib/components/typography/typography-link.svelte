<script lang="ts" module>
	import type { HTMLAnchorAttributes } from "svelte/elements";
	import type { WithElementRef } from "../../utils.js";

	export type LinkProps = WithElementRef<HTMLAnchorAttributes>;
</script>

<script lang="ts">
	import { cn } from "../../utils.js";

	let { ref = $bindable(null), class: className, children, ...restProps }: LinkProps = $props();
</script>

<a data-slot="typography-link" class={cn("font-medium text-primary", className)} bind:this={ref} {...restProps}>
	{@render children?.()}
</a>
