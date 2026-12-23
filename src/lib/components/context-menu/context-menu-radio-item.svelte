<script lang="ts" module>
	import { ContextMenu as ContextMenuPrimitive } from "bits-ui";

	import type { WithoutChild } from "../../utils.js";

	export type RadioItemProps = WithoutChild<ContextMenuPrimitive.RadioItemProps> & {
		inset?: boolean | undefined;
	};
</script>

<script lang="ts">
	import { SelectionIndicatorIcon } from "xvelte:icons";

	import { cn } from "../../utils.js";

	let { ref = $bindable(null), class: className, inset, children: childrenProp, ...restProps }: RadioItemProps = $props();
</script>

<ContextMenuPrimitive.RadioItem
	bind:ref
	data-slot="context-menu-radio-item"
	data-inset={inset}
	class={cn(
		"relative flex cursor-default items-center gap-1.5 rounded-md py-1 pr-8 pl-1.5 text-sm outline-hidden select-none focus:bg-accent focus:text-accent-foreground data-inset:pl-7 data-disabled:pointer-events-none data-disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
		className
	)}
	{...restProps}
>
	{#snippet children({ checked })}
		<span class="pointer-events-none absolute right-2">
			{#if checked}
				<SelectionIndicatorIcon />
			{/if}
		</span>
		{@render childrenProp?.({ checked })}
	{/snippet}
</ContextMenuPrimitive.RadioItem>
