<script lang="ts" module>
	import type { ColorFormat } from "./color-picker-context.js";
	import type { HTMLAttributes } from "svelte/elements";
	import type { WithElementRef } from "../../utils.js";
	export type RootProps = WithElementRef<HTMLAttributes<HTMLDivElement>> & {
		value?: string | undefined;
		allowOpacity?: boolean | undefined;
		defaultFormat?: ColorFormat | undefined;
		formats?: readonly ColorFormat[] | undefined;
	};
</script>

<script lang="ts">
	import { untrack } from "svelte";
	import { cn } from "../../utils.js";
	import { parseColor, formatOutput } from "./color-picker-color.js";
	import { setColorPickerContext, type ColorChannels } from "./color-picker-context.js";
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
	let channels = $state<ColorChannels>(untrack(() => parseColor(value) ?? { h: 0, s: 0, v: 0, a: 1 }));
	let format = $state<ColorFormat>(untrack(() => (formats.includes(defaultFormat) ? defaultFormat : (formats[0] ?? "hex"))));
	let lastValue = untrack(() => value);

	function updateExternal() {
		lastValue = formatOutput(channels.h, channels.s, channels.v, allowOpacity ? channels.a : 1, format);
		value = lastValue;
	}
	$effect(() => {
		const incoming = value;
		if (incoming !== lastValue) {
			const parsed = parseColor(incoming);
			if (parsed) {
				channels = parsed;
				lastValue = incoming;
			}
		}
		if (!formats.includes(format) && formats.length) {
			format = formats[0];
			updateExternal();
		}
	});
	setColorPickerContext({
		get channels() {
			return channels;
		},
		get value() {
			return value;
		},
		get format() {
			return format;
		},
		get formats() {
			return formats;
		},
		get allowOpacity() {
			return allowOpacity;
		},
		setChannels(next) {
			channels = { ...channels, ...next };
			updateExternal();
		},
		setFormat(next) {
			if (formats.includes(next)) {
				format = next;
				updateExternal();
			}
		},
		setValue(next) {
			const parsed = parseColor(next);
			if (!parsed) return false;
			channels = parsed;
			updateExternal();
			return true;
		}
	});
</script>

<div
	bind:this={ref}
	data-slot="color-picker"
	class={cn("flex w-87.5 flex-col gap-3 rounded-lg border bg-popover p-3 shadow-sm", className)}
	{...restProps}
>
	{@render children?.()}
</div>
