<script lang="ts" module>
	import type { HTMLInputAttributes } from "svelte/elements";
	import type { WithElementRef } from "../../utils.js";
	export type AlphaInputProps = WithElementRef<Omit<HTMLInputAttributes, "type" | "value" | "min" | "max">>;
</script>

<script lang="ts">
	import { cn } from "../../utils.js";
	import { getLocalization } from "../../localization/context.js";
	import { getColorPickerContext } from "./color-picker-context.js";
	let { ref = $bindable(null), class: className, ...restProps }: AlphaInputProps = $props();
	const color = getColorPickerContext();
	const m = getLocalization().messages;
</script>

{#if color.allowOpacity}
	<input
		bind:this={ref}
		data-slot="color-picker-alpha-input"
		aria-label={m.xvelte_silver_crane_opacity()}
		type="number"
		min="0"
		max="100"
		step="1"
		value={Math.round(color.channels.a * 100)}
		class={cn("h-9 w-18 rounded-md border bg-background px-2 text-right font-mono text-xs", className)}
		oninput={(event) => {
			const val = event.currentTarget.valueAsNumber;
			if (Number.isFinite(val)) color.setChannels({ a: Math.min(100, Math.max(0, val)) / 100 });
		}}
		{...restProps}
	/>
{/if}
