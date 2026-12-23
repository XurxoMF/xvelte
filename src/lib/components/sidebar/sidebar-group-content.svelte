<script lang="ts" module>
	import type { HTMLAttributes } from "svelte/elements";
	import type { WithElementRef } from "../../utils.js";

	export type GroupContentProps = WithElementRef<HTMLAttributes<HTMLDivElement>>;
</script>

<script lang="ts">
	import { cn } from "../../utils.js";

	let { ref = $bindable(null), class: className, children, ...restProps }: GroupContentProps = $props();
</script>

<div bind:this={ref} data-slot="sidebar-group-content" data-sidebar="group-content" class={cn("w-full text-sm", className)} {...restProps}>
	{@render children?.()}
</div>
