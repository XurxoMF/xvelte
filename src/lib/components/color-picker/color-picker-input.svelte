<script lang="ts" module>
	import type { HTMLInputAttributes } from "svelte/elements";
	import type { WithElementRef } from "../../utils.js";
	export type InputProps = WithElementRef<Omit<HTMLInputAttributes, "type" | "value">>;
</script>

<script lang="ts">
	import { getLocalization } from "../../localization/context.js";
	import { cn } from "../../utils.js";
	import { getColorPickerContext } from "./color-picker-context.js";
	let { ref = $bindable(null), class: className, ...restProps }: InputProps = $props();
	const color = getColorPickerContext();
	const m = getLocalization().messages;
	let draft = $state(color.value);
	let focused = $state(false);
	$effect(() => {
		if (!focused) draft = color.value;
	});
	function commit() {
		color.setValue(draft);
		draft = color.value;
	}
</script>

<input
	bind:this={ref}
	data-slot="color-picker-input"
	type="text"
	aria-label={m.xvelte_misty_crane_value()}
	bind:value={draft}
	class={cn("h-9 min-w-0 flex-1 rounded-md border bg-background px-2 font-mono text-xs", className)}
	onfocus={() => {
		focused = true;
	}}
	onblur={() => {
		focused = false;
		commit();
	}}
	onkeydown={(event) => {
		if (event.key === "Enter") {
			event.preventDefault();
			commit();
		}
	}}
	{...restProps}
/>
