<script lang="ts" module>
	import { DropdownMenu as DropdownMenuPrimitive } from "bits-ui";

	import type { Snippet } from "svelte";
	import type { WithoutChildrenOrChild } from "../../utils.js";

	export type CheckboxItemProps = WithoutChildrenOrChild<DropdownMenuPrimitive.CheckboxItemProps> & {
		inset?: boolean | undefined;
		children?: Snippet | undefined;
	};
</script>

<script lang="ts">
	import { SelectionIndicatorIcon, IndeterminateIndicatorIcon } from "xvelte:icons";

	import { menuIndicator, menuRow } from "../../internal/menu-styles.js";
	import { cn } from "../../utils.js";

	let {
		ref = $bindable(null),
		checked = $bindable(false),
		indeterminate = $bindable(false),
		class: className,
		inset,
		children: childrenProp,
		...restProps
	}: CheckboxItemProps = $props();
</script>

<DropdownMenuPrimitive.CheckboxItem
	bind:ref
	bind:checked
	bind:indeterminate
	data-slot="dropdown-menu-checkbox-item"
	data-inset={inset || undefined}
	class={cn(menuRow, "pe-8", className)}
	{...restProps}
>
	{#snippet children({ checked, indeterminate })}
		<span class={menuIndicator} data-slot="dropdown-menu-checkbox-item-indicator" aria-hidden="true">
			{#if indeterminate}
				<IndeterminateIndicatorIcon />
			{:else if checked}
				<SelectionIndicatorIcon />
			{/if}
		</span>
		{@render childrenProp?.()}
	{/snippet}
</DropdownMenuPrimitive.CheckboxItem>
