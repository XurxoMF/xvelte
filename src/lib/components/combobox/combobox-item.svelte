<script lang="ts" module>
	import type { Snippet } from "svelte";

	import type { WithoutChild } from "../../utils.js";

	import * as Command from "../command/index.js";

	/** Props for a selectable Combobox option. */
	export type ItemProps = Omit<WithoutChild<Command.ItemProps>, "value" | "onSelect"> & {
		/** Stable searchable and selected value. */
		value: string;
		/** Callback invoked after Combobox selection behavior runs. */
		onSelect?: (() => void) | undefined;
		/** Visible option content. */
		children: Snippet;
	};
</script>

<script lang="ts">
	import { getComboboxContext } from "./combobox-context.svelte.js";

	import { SelectionIndicatorIcon } from "xvelte:icons";

	import { cn } from "../../utils.js";
	import { optionIndicator } from "../../internal/menu-styles.js";

	let { ref = $bindable(null), value, onSelect, disabled = false, class: className, children, ...restProps }: ItemProps = $props();

	const ctx = getComboboxContext();
</script>

<Command.Item
	bind:ref
	data-slot="combobox-item"
	{value}
	disabled={ctx.disabled || disabled}
	onSelect={() => {
		ctx.selectItem(value);
		onSelect?.();
	}}
	class={cn("w-full pe-8 *:[span]:last:flex *:[span]:last:items-center *:[span]:last:gap-2", className)}
	{...restProps}
>
	{@render children()}

	<span class={optionIndicator}>
		{#if ctx.isSelected(value)}
			<SelectionIndicatorIcon />
		{/if}
	</span>
</Command.Item>
