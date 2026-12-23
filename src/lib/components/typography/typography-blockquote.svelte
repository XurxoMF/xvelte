<script lang="ts" module>
	import type { HTMLBlockquoteAttributes } from "svelte/elements";
	import type { WithElementRef } from "../../utils.js";

	export type BlockquoteProps = WithElementRef<HTMLBlockquoteAttributes>;
</script>

<script lang="ts">
	import { cn } from "../../utils.js";

	let { ref = $bindable(null), class: className, children, ...restProps }: BlockquoteProps = $props();
</script>

<blockquote data-slot="typography-blockquote" class={cn("border-s-2 ps-6 italic", className)} bind:this={ref} {...restProps}>
	{@render children?.()}
</blockquote>
