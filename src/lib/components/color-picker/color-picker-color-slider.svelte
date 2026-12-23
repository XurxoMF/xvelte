<script lang="ts" module>
	import type { HTMLInputAttributes } from "svelte/elements";
	import type { WithElementRef } from "../../utils.js";
	export type ColorSliderProps = WithElementRef<Omit<HTMLInputAttributes, "type" | "value" | "min" | "max">, HTMLInputElement>;
</script>

<script lang="ts">
	import { cn } from "../../utils.js";
	import { getLocalization } from "../../localization/context.js";
	import { getColorPickerContext } from "./color-picker-context.svelte.js";
	let { ref = $bindable(null), class: className, oninput, ...restProps }: ColorSliderProps = $props();
	const color = getColorPickerContext();
	const m = getLocalization().messages;
</script>

<input
	bind:this={ref}
	data-slot="color-picker-color-slider"
	type="range"
	min="0"
	max="360"
	step="1"
	value={color.hue}
	aria-label={m.xvelte_amber_crane_hue()}
	class={cn(
		"h-3 w-full cursor-pointer appearance-none rounded-full shadow-sm ring-1 ring-black/5 [&::-webkit-slider-thumb]:size-3 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-white [&::-moz-range-thumb]:size-3 [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:bg-white",
		className
	)}
	style:background="linear-gradient(to right, #f00, #ff0, #0f0, #0ff, #00f, #f0f, #f00)"
	oninput={(event) => {
		oninput?.(event);
		if (!event.defaultPrevented) color.hue = event.currentTarget.valueAsNumber;
	}}
	{...restProps}
/>
