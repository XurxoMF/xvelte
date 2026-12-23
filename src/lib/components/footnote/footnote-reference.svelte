<script lang="ts" module>
	import type { Snippet } from "svelte";
	import type { HTMLAnchorAttributes } from "svelte/elements";
	import type { WithElementRef, WithoutChildren } from "../../utils.js";

	/** Props for an inline link from document content to one footnote definition. */
	export type ReferenceProps = WithoutChildren<WithElementRef<HTMLAnchorAttributes>> & {
		/** Destination ID of the matching footnote definition. */
		href: string;
		/** Visible footnote number and parameter for the default accessible label. */
		number: number;
		/** Optional custom marker content in place of the footnote number. */
		children?: Snippet | undefined;
	};
</script>

<script lang="ts">
	import { cn } from "../../utils.js";
	import { getLocalization } from "../../localization/context.js";

	const localization = getLocalization();
	const m = localization.messages;

	let { ref = $bindable(null), href, number, class: className, children, "aria-label": ariaLabelProp, ...restProps }: ReferenceProps = $props();

	const ariaLabel = $derived(ariaLabelProp ?? m.xvelte_ivory_badger_drift({ number }));
</script>

<sup data-slot="footnote-reference" class="ms-0.5 align-super text-xs leading-none">
	<a
		bind:this={ref}
		data-slot="footnote-reference-link"
		// eslint-disable-next-line svelte/no-navigation-without-resolve
		{href}
		aria-label={ariaLabel}
		class={cn("font-medium text-primary no-underline hover:underline", className)}
		{...restProps}
	>
		{#if children}
			{@render children()}
		{:else}
			{number}
		{/if}
	</a>
</sup>
