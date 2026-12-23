<script lang="ts" module>
	import type { HTMLAttributes } from "svelte/elements";
	import type { WithElementRef } from "../../utils.js";

	export type LabelProps = WithElementRef<HTMLAttributes<HTMLDivElement>> & {
		inset?: boolean | undefined;
	};
</script>

<script lang="ts">
	import { cn } from "../../utils.js";

	let { ref = $bindable(null), class: className, inset, children, ...restProps }: LabelProps = $props();
</script>

<div
	bind:this={ref}
	data-slot="dropdown-menu-label"
	data-inset={inset}
	class={cn("px-1.5 py-1 text-xs font-medium text-muted-foreground data-inset:pl-7", className)}
	{...restProps}
>
	{@render children?.()}
</div>
