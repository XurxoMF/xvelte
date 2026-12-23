<script lang="ts" module>
	import type { HTMLAttributes } from "svelte/elements";
	import type { WithElementRef } from "../../utils.js";

	export type GroupProps = WithElementRef<HTMLAttributes<HTMLElement>>;
</script>

<script lang="ts">
	import { cn } from "../../utils.js";

	let { ref = $bindable(null), class: className, children, ...restProps }: GroupProps = $props();
</script>

<div bind:this={ref} data-slot="sidebar-group" data-sidebar="group" class={cn("relative flex w-full min-w-0 flex-col p-2", className)} {...restProps}>
	{@render children?.()}
</div>
