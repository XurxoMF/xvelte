<script lang="ts" module>
	import type { SVGAttributes } from "svelte/elements";

	export type RootProps = SVGAttributes<SVGSVGElement>;
</script>

<script lang="ts">
	import { LoadingIcon } from "xvelte:icons";

	import { cn } from "../../utils.js";
	import { getLocalization } from "../../localization/context.js";

	const localization = getLocalization();
	const m = localization.messages;

	let {
		class: className,
		role = "status",
		// we add name, color, and stroke for compatibility with different icon libraries props
		name,
		color,
		stroke,
		"aria-label": ariaLabelProp,
		...restProps
	}: RootProps = $props();

	const ariaLabel = $derived(ariaLabelProp ?? m.xvelte_lucky_cedar_load());
</script>

<LoadingIcon
	data-slot="spinner"
	{role}
	{...name == null ? {} : { name }}
	{...color == null ? {} : { color }}
	{...stroke == null ? {} : { stroke }}
	aria-label={ariaLabel}
	class={cn("size-4 animate-spin", className)}
	{...restProps}
/>
