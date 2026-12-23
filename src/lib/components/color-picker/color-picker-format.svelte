<script lang="ts" module>
	import type { HTMLSelectAttributes } from "svelte/elements";
	import type { WithElementRef } from "../../utils.js";
	export type FormatProps = WithElementRef<Omit<HTMLSelectAttributes, "value">>;
</script>

<script lang="ts">
	import { cn } from "../../utils.js";
	import { getLocalization } from "../../localization/context.js";
	import { getColorPickerContext, type ColorFormat } from "./color-picker-context.js";
	let { ref = $bindable(null), class: className, ...restProps }: FormatProps = $props();
	const color = getColorPickerContext();
	const m = getLocalization().messages;
</script>

{#if color.formats.length > 1}
	<select
		bind:this={ref}
		data-slot="color-picker-format"
		aria-label={m.xvelte_lucid_crane_format()}
		value={color.format}
		class={cn("h-9 rounded-md border bg-background px-2 text-xs", className)}
		onchange={(event) => color.setFormat(event.currentTarget.value as ColorFormat)}
		{...restProps}
	>
		{#each color.formats as format (format)}<option value={format}>{format.toUpperCase()}</option>{/each}
	</select>
{/if}
