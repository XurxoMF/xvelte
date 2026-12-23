<script lang="ts" module>
	import type { HTMLAttributes } from "svelte/elements";
	import type { WithElementRef } from "../../utils.js";

	/** Props for the labelled section that contains a document's footnote definitions. */
	export type RootProps = WithElementRef<HTMLAttributes<HTMLElement>, HTMLElement>;
</script>

<script lang="ts">
	import { cn } from "../../utils.js";
	import { getLocalization } from "../../localization/context.js";

	const localization = getLocalization();
	const m = localization.messages;

	let { ref = $bindable(null), class: className, children, "aria-label": ariaLabelProp, ...restProps }: RootProps = $props();

	const ariaLabel = $derived(ariaLabelProp ?? m.xvelte_hollow_cedar_dance());
</script>

<section bind:this={ref} data-slot="footnote" aria-label={ariaLabel} class={cn("border-t border-border pt-4 text-sm", className)} {...restProps}>
	{@render children?.()}
</section>
