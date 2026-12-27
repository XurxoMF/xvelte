<script lang="ts" module>
	import { ScrollArea as ScrollAreaPrimitive } from "bits-ui";

	import type { WithoutChild } from "../../utils.js";

	/** Props for the Scroll Area state and outer container. */
	export type RootProps = WithoutChild<ScrollAreaPrimitive.RootProps>;
</script>

<script lang="ts">
	import { setScrollAreaContext } from "./scroll-area-context.svelte.js";

	import { cn } from "../../utils.js";

	let { ref = $bindable(null), class: className, children, ...restProps }: RootProps = $props();

	const context = setScrollAreaContext();
</script>

<ScrollAreaPrimitive.Root bind:ref data-slot="scroll-area" class={cn("relative overflow-hidden", className)} {...restProps}>
	{@render children?.()}

	{#if context.hasCorner}
		<ScrollAreaPrimitive.Corner
			data-slot="scroll-area-corner"
			class="pointer-events-none h-(--bits-scroll-area-corner-height) w-(--bits-scroll-area-corner-width)"
		/>
	{/if}
</ScrollAreaPrimitive.Root>
