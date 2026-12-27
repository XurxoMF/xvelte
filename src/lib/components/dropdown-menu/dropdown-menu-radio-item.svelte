<script lang="ts" module>
	import { DropdownMenu as DropdownMenuPrimitive } from "bits-ui";

	import type { WithoutChild } from "../../utils.js";

	export type RadioItemProps = WithoutChild<DropdownMenuPrimitive.RadioItemProps> & {
		inset?: boolean | undefined;
	};
</script>

<script lang="ts">
	import { SelectionIndicatorIcon } from "xvelte:icons";

	import { menuIndicator, menuRow } from "../../internal/menu-styles.js";
	import { cn } from "../../utils.js";

	let { ref = $bindable(null), class: className, inset, children: childrenProp, ...restProps }: RadioItemProps = $props();
</script>

<DropdownMenuPrimitive.RadioItem
	bind:ref
	data-slot="dropdown-menu-radio-item"
	data-inset={inset || undefined}
	class={cn(menuRow, "pe-8", className)}
	{...restProps}
>
	{#snippet children({ checked })}
		<span class={menuIndicator} data-slot="dropdown-menu-radio-item-indicator" aria-hidden="true">
			{#if checked}
				<SelectionIndicatorIcon />
			{/if}
		</span>
		{@render childrenProp?.({ checked })}
	{/snippet}
</DropdownMenuPrimitive.RadioItem>
