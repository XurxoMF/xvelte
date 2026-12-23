<script lang="ts" module>
	import type { HTMLAttributes } from "svelte/elements";
	import type { WithElementRef } from "../../utils.js";

	export type RootProps = WithElementRef<HTMLAttributes<HTMLElement>>;
</script>

<script lang="ts">
	import { getLocalization } from "../../localization/context.js";
	const m = getLocalization().messages;

	let { ref = $bindable(null), class: className, children, ...restProps }: RootProps = $props();
</script>

<nav bind:this={ref} data-slot="breadcrumb" aria-label={m.xvelte_orchid_tern_breadcrumb()} class={className} {...restProps}>
	{@render children?.()}
</nav>
