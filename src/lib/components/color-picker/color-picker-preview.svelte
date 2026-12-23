<script lang="ts" module>
	import type { HTMLAttributes } from "svelte/elements";
	import type { WithElementRef } from "../../utils.js";
	export type PreviewProps = WithElementRef<HTMLAttributes<HTMLDivElement>, HTMLDivElement>;
</script>

<script lang="ts">
	import { cn } from "../../utils.js";
	import { getColorPickerContext } from "./color-picker-context.svelte.js";
	let { ref = $bindable(null), class: className, ...restProps }: PreviewProps = $props();
	const color = getColorPickerContext();
</script>

<div
	bind:this={ref}
	data-slot="color-picker-preview"
	class={cn("relative size-8 shrink-0 overflow-hidden rounded-md border shadow-sm", className)}
	style:background="repeating-conic-gradient(#ddd 0% 25%, #fff 0% 50%) 0 0 / 8px 8px"
	{...restProps}
>
	<div class="absolute inset-0" style:background-color={color.color}></div>
</div>
