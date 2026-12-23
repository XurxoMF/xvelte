<script lang="ts" module>
	import type { HTMLLiAttributes } from "svelte/elements";
	import type { WithElementRef } from "../../utils.js";

	/** Props for one native list item. */
	export type ItemProps = WithElementRef<HTMLLiAttributes, HTMLLIElement>;
</script>

<script lang="ts">
	import { cn } from "../../utils.js";

	let { ref = $bindable(null), class: className, children, ...restProps }: ItemProps = $props();
</script>

<li bind:this={ref} data-slot="list-item" class={cn("leading-7", className)} {...restProps}>
	{@render children?.()}
</li>
