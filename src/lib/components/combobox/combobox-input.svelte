<script lang="ts" module>
	import type { WithoutChild } from "../../utils.js";

	import * as Command from "../command/index.js";

	/** Props for the Combobox search input. */
	export type InputProps = WithoutChild<Command.InputProps>;
</script>

<script lang="ts">
	import { getComboboxContext } from "./combobox-context.svelte.js";

	import { cn } from "../../utils.js";
	import { getLocalization } from "../../localization/context.js";

	const localization = getLocalization();
	const m = localization.messages;

	let {
		ref = $bindable(null),
		value = $bindable(""),
		placeholder: placeholderProp,
		disabled = false,
		class: className,
		...restProps
	}: InputProps = $props();

	const placeholder = $derived(placeholderProp ?? m.xvelte_harbor_wren_pause());

	const ctx = getComboboxContext();
</script>

<Command.Input
	bind:ref
	bind:value
	data-slot="combobox-input"
	{placeholder}
	disabled={ctx.disabled || disabled}
	class={cn(className)}
	{...restProps}
/>
