# Color Picker

Compose a color editor using a shared HSVA state. The bound `value` uses the selected output format. Individual controls may be omitted or arranged by the application.

```svelte
<script lang="ts">
	import * as ColorPicker from "@xurxomf/xvelte/components/color-picker";
	let color = $state("oklch(0.65 0.2 240)");
</script>

<ColorPicker.Root bind:value={color} allowOpacity defaultFormat="oklch" formats={["oklch"]}>
	<ColorPicker.Saturation />
	<div class="flex items-center gap-3">
		<ColorPicker.Preview />
		<div class="flex flex-1 flex-col gap-3">
			<ColorPicker.Hue />
			<ColorPicker.Alpha />
		</div>
	</div>
	<div class="flex gap-2">
		<ColorPicker.Format />
		<ColorPicker.Input />
		<ColorPicker.AlphaInput />
	</div>
</ColorPicker.Root>
```

## Public API

`RootProps` extends div props with bindable `value` and `ref`, `allowOpacity` (false), `defaultFormat` (hex), `formats` (hex, rgb, hsl, oklch) and children. `ColorFormat` is the union of those four values. `ColorChannels` contains `h`, `s`, `v`, `a`. Every part supports a class and its native element props and exports its corresponding props type.

- `Saturation` — two-axis saturation/brightness control with pointer capture and arrow-key support.
- `Hue` — native range input from 0 to 360.
- `Alpha` — native opacity range, rendered when `allowOpacity` is enabled.
- `Preview` — current color over a transparency checkerboard.
- `Format` — select for the configured formats, rendered when multiple formats are available.
- `Input` — editable CSS color value, committed on blur or Enter.
- `AlphaInput` — numeric opacity input from 0 to 100, rendered when opacity is enabled.

All controls must be within `Root`. Use `formats={["oklch"]}` with `defaultFormat="oklch"` for theme token editing. No format switcher is rendered in that configuration. The root owns state and renders the provided children. A migration from the 2.x single-root picker requires adding the desired parts explicitly.

Built-in labels are supplied by xvelte's localization catalog. The package source and exported types define the exact props and behavior.
