<script lang="ts" module>
	import type { HTMLLiAttributes } from "svelte/elements";
	import type { WithElementRef } from "../../utils.js";

	export type SeparatorProps = WithElementRef<HTMLLiAttributes>;
</script>

<script lang="ts">
	import { BreadcrumbSeparatorIcon } from "xvelte:icons";

	import { cn } from "../../utils.js";

	let { ref = $bindable(null), class: className, children, ...restProps }: SeparatorProps = $props();
</script>

<li bind:this={ref} data-slot="breadcrumb-separator" role="presentation" aria-hidden="true" class={cn("[&>svg]:size-3.5", className)} {...restProps}>
	{#if children}
		{@render children?.()}
	{:else}
		<BreadcrumbSeparatorIcon />
	{/if}
</li>
