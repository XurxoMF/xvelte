<script lang="ts" module>
	import type { Snippet } from "svelte";
	import type { HTMLAttributes } from "svelte/elements";
	import type { ColorFormat, ColorPickerContext } from "./color-picker-context.svelte.js";
	import type { WithElementRef, WithoutChildren } from "../../utils.js";

	/** Configuration and composed children for a single color picker. */
	export type RootProps = WithElementRef<WithoutChildren<HTMLAttributes<HTMLDivElement>>, HTMLDivElement> & {
		value?: string | undefined;
		allowOpacity?: boolean | undefined;
		defaultFormat?: ColorFormat | undefined;
		formats?: readonly ColorFormat[] | undefined;
		children?: Snippet<[ColorPickerContext]> | undefined;
	};
</script>

<script lang="ts">
	import { cn } from "../../utils.js";
	import { setColorPickerContext } from "./color-picker-context.svelte.js";

	let {
		value = $bindable("#000000"),
		ref = $bindable(null),
		class: className,
		allowOpacity = false,
		defaultFormat = "hex",
		formats = ["hex", "rgb", "hsl", "oklch"],
		children,
		...restProps
	}: RootProps = $props();

	const ctx = setColorPickerContext({
		get value() {
			return value;
		},
		set value(next) {
			value = next;
		},
		get allowOpacity() {
			return allowOpacity;
		},
		get defaultFormat() {
			return defaultFormat;
		},
		get formats() {
			return formats;
		}
	});
</script>

<div
	bind:this={ref}
	data-slot="color-picker"
	class={cn("flex w-87.5 flex-col gap-3 rounded-lg border bg-popover p-3 shadow-sm", className)}
	{...restProps}
>
	{@render children?.(ctx)}
</div>
