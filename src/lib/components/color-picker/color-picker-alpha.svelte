<script lang="ts" module>
	import type { HTMLInputAttributes } from "svelte/elements";
	import type { WithElementRef } from "../../utils.js";
	export type AlphaProps = WithElementRef<Omit<HTMLInputAttributes, "type" | "value" | "min" | "max">>;
</script>

<script lang="ts">
	import { cn } from "../../utils.js";
	import { getLocalization } from "../../localization/context.js";
	import { getColorPickerContext } from "./color-picker-context.js";
	import { formatOutput } from "./color-picker-color.js";
	let { ref = $bindable(null), class: className, ...restProps }: AlphaProps = $props();
	const color = getColorPickerContext();
	const m = getLocalization().messages;
	const opaque = $derived(formatOutput(color.channels.h, color.channels.s, color.channels.v, 1, "hex"));
</script>

{#if color.allowOpacity}
	<input
		bind:this={ref}
		data-slot="color-picker-alpha"
		type="range"
		min="0"
		max="100"
		step="1"
		value={Math.round(color.channels.a * 100)}
		aria-label={m.xvelte_silver_crane_opacity()}
		class={cn(
			"h-3 w-full cursor-pointer appearance-none rounded-full shadow-sm ring-1 ring-black/5 [&::-webkit-slider-thumb]:size-3 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-white [&::-moz-range-thumb]:size-3 [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:bg-white",
			className
		)}
		style:background={`linear-gradient(to right, transparent, ${opaque}), repeating-conic-gradient(#ddd 0% 25%, #fff 0% 50%) 0 0 / 8px 8px`}
		oninput={(event) => color.setChannels({ a: event.currentTarget.valueAsNumber / 100 })}
		{...restProps}
	/>
{/if}
