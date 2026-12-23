<script lang="ts" module>
	import type { HTMLInputAttributes } from "svelte/elements";
	import type { WithElementRef } from "../../utils.js";
	export type OpacitySliderProps = WithElementRef<Omit<HTMLInputAttributes, "type" | "value" | "min" | "max">, HTMLInputElement>;
</script>

<script lang="ts">
	import { cn } from "../../utils.js";
	import { getLocalization } from "../../localization/context.js";
	import { getColorPickerContext } from "./color-picker-context.svelte.js";
	let { ref = $bindable(null), class: className, oninput, ...restProps }: OpacitySliderProps = $props();
	const color = getColorPickerContext();
	const m = getLocalization().messages;
</script>

{#if color.allowOpacity}
	<input
		bind:this={ref}
		data-slot="color-picker-opacity-slider"
		type="range"
		min="0"
		max="100"
		step="1"
		value={color.opacity}
		aria-label={m.xvelte_silver_crane_opacity()}
		class={cn(
			"h-3 w-full cursor-pointer appearance-none rounded-full shadow-sm ring-1 ring-black/5 [&::-webkit-slider-thumb]:size-3 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-white [&::-moz-range-thumb]:size-3 [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:bg-white",
			className
		)}
		style:background={`linear-gradient(to right, transparent, ${color.opaqueColor}), repeating-conic-gradient(#ddd 0% 25%, #fff 0% 50%) 0 0 / 8px 8px`}
		oninput={(event) => {
			oninput?.(event);
			if (!event.defaultPrevented) color.opacity = event.currentTarget.valueAsNumber;
		}}
		{...restProps}
	/>
{/if}
