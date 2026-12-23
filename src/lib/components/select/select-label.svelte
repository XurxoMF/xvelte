<script lang="ts" module>
	import type { HTMLAttributes } from "svelte/elements";
	import type { WithElementRef } from "../../utils.js";

	export type LabelProps = WithElementRef<HTMLAttributes<HTMLDivElement>> & {};
</script>

<script lang="ts">
	import { cn } from "../../utils.js";

	let { ref = $bindable(null), class: className, children, ...restProps }: LabelProps = $props();
</script>

<div bind:this={ref} data-slot="select-label" class={cn("px-1.5 py-1 text-xs text-muted-foreground", className)} {...restProps}>
	{@render children?.()}
</div>
