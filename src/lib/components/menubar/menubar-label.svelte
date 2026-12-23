<script lang="ts" module>
	import type { HTMLAttributes } from "svelte/elements";
	import type { WithElementRef } from "bits-ui";

	export type LabelProps = WithElementRef<HTMLAttributes<HTMLElement>> & {
		inset?: boolean | undefined;
	};
</script>

<script lang="ts">
	import { cn } from "../../utils.js";

	let { ref = $bindable(null), inset, children, class: className, ...restProps }: LabelProps = $props();
</script>

<div
	bind:this={ref}
	data-slot="menubar-label"
	data-inset={inset}
	class={cn("px-1.5 py-1 text-sm font-medium data-inset:pl-7", className)}
	{...restProps}
>
	{@render children?.()}
</div>
