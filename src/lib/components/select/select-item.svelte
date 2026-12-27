<script lang="ts" module>
	import { Select as SelectPrimitive } from "bits-ui";

	import type { WithoutChild } from "../../utils.js";

	export type ItemProps = WithoutChild<SelectPrimitive.ItemProps>;
</script>

<script lang="ts">
	import { SelectionIndicatorIcon } from "xvelte:icons";

	import { cn } from "../../utils.js";
	import { optionIndicator, selectRow } from "../../internal/menu-styles.js";

	let { ref = $bindable(null), class: className, value, label, children: childrenProp, ...restProps }: ItemProps = $props();
</script>

<SelectPrimitive.Item bind:ref {value} data-slot="select-item" class={cn(selectRow, className)} {...restProps}>
	{#snippet children({ selected, highlighted })}
		<span class={optionIndicator}>
			{#if selected}
				<SelectionIndicatorIcon />
			{/if}
		</span>
		<span class="shrink-0 whitespace-nowrap">
			{#if childrenProp}
				{@render childrenProp({ selected, highlighted })}
			{:else}
				{label || value}
			{/if}
		</span>
	{/snippet}
</SelectPrimitive.Item>
