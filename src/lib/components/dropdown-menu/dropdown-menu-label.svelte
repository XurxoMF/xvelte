<script lang="ts" module>
	import type { HTMLAttributes } from "svelte/elements";
	import type { WithElementRef } from "../../utils.js";

	export type LabelProps = WithElementRef<HTMLAttributes<HTMLDivElement>> & {
		inset?: boolean | undefined;
	};
</script>

<script lang="ts">
	import { menuHeading } from "../../internal/menu-styles.js";
	import { cn } from "../../utils.js";

	let { ref = $bindable(null), class: className, inset, children, ...restProps }: LabelProps = $props();
</script>

<div bind:this={ref} data-slot="dropdown-menu-label" data-inset={inset || undefined} class={cn(menuHeading, className)} {...restProps}>
	{@render children?.()}
</div>
