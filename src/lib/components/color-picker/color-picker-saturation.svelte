<script lang="ts" module>
	import type { HTMLAttributes } from "svelte/elements";
	import type { WithElementRef } from "../../utils.js";
	export type SaturationProps = WithElementRef<HTMLAttributes<HTMLDivElement>>;
</script>

<script lang="ts">
	import { cn } from "../../utils.js";
	import { getLocalization } from "../../localization/context.js";
	import { getColorPickerContext } from "./color-picker-context.js";
	let { ref = $bindable(null), class: className, ...restProps }: SaturationProps = $props();
	const color = getColorPickerContext();
	const m = getLocalization().messages;
	function update(event: PointerEvent) {
		if (!ref) return;
		const rect = ref.getBoundingClientRect();
		color.setChannels({
			s: Math.max(0, Math.min(100, ((event.clientX - rect.left) / rect.width) * 100)),
			v: Math.max(0, Math.min(100, (1 - (event.clientY - rect.top) / rect.height) * 100))
		});
	}
	function keydown(event: KeyboardEvent) {
		const { s, v } = color.channels;
		const step = event.shiftKey ? 10 : 1;
		if (event.key === "ArrowLeft") color.setChannels({ s: Math.max(0, s - step) });
		else if (event.key === "ArrowRight") color.setChannels({ s: Math.min(100, s + step) });
		else if (event.key === "ArrowDown") color.setChannels({ v: Math.max(0, v - step) });
		else if (event.key === "ArrowUp") color.setChannels({ v: Math.min(100, v + step) });
		else return;
		event.preventDefault();
	}
</script>

<div
	bind:this={ref}
	data-slot="color-picker-saturation"
	class={cn("relative h-56 w-full cursor-crosshair touch-none overflow-hidden rounded-md shadow-sm", className)}
	style:background-color={`hsl(${color.channels.h}, 100%, 50%)`}
	role="slider"
	aria-label={m.xvelte_pearl_bison_color()}
	aria-valuemin={0}
	aria-valuemax={100}
	aria-valuenow={color.channels.s}
	aria-valuetext={`${Math.round(color.channels.s)}%, ${Math.round(color.channels.v)}%`}
	tabindex="0"
	onpointerdown={(event) => {
		event.currentTarget.setPointerCapture(event.pointerId);
		update(event);
	}}
	onpointermove={(event) => {
		if (event.currentTarget.hasPointerCapture(event.pointerId)) update(event);
	}}
	onkeydown={keydown}
	{...restProps}
>
	<div class="pointer-events-none absolute inset-0 bg-linear-to-r from-white to-transparent"></div>
	<div class="pointer-events-none absolute inset-0 bg-linear-to-t from-black to-transparent"></div>
	<div
		class="pointer-events-none absolute h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white shadow-sm ring-1 ring-black/20"
		style:left={`${color.channels.s}%`}
		style:top={`${100 - color.channels.v}%`}
	></div>
</div>
