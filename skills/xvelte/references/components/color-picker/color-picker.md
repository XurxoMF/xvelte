# Color Picker

Compose a color editor with independent visual controls and application-defined inputs. `Root` initializes reactive color state and exposes it through its children snippet and Svelte context. The root's bound value contains the last accepted color in the selected output format.

```svelte
<script lang="ts">
	import * as ColorPicker from "@xurxomf/xvelte/components/color-picker";
	import * as Input from "@xurxomf/xvelte/components/input";
	import * as Select from "@xurxomf/xvelte/components/select";
	let color = $state("oklch(0.65 0.2 240)");
</script>

<ColorPicker.Root bind:value={color} allowOpacity defaultFormat="oklch">
	{#snippet children(ctx)}
		<ColorPicker.Gradient />
		<div class="flex items-center gap-3">
			<ColorPicker.Preview />
			<div class="flex flex-1 flex-col gap-3">
				<ColorPicker.ColorSlider />
				<ColorPicker.OpacitySlider />
			</div>
		</div>
		<div class="flex gap-2">
			{#if ctx.formats.length > 1}
				<Select.Root type="single" bind:value={ctx.format}>
					<Select.Trigger aria-label="Color format">{ctx.format.toUpperCase()}</Select.Trigger>
					<Select.Content>
						{#each ctx.formats as format (format)}
							<Select.Item value={format}>{format.toUpperCase()}</Select.Item>
						{/each}
					</Select.Content>
				</Select.Root>
			{/if}
			<Input.Root aria-label="Color value" bind:value={ctx.value} onblur={() => ctx.commitValue()} />
			{#if ctx.allowOpacity}
				<Input.Root aria-label="Opacity" type="number" min={0} max={100} bind:value={ctx.opacity} class="w-20" />
			{/if}
		</div>
	{/snippet}
</ColorPicker.Root>
```

## Public API

`RootProps` extends div props with bindable `value` and `ref`, `allowOpacity` (false), `defaultFormat` (hex), `formats` (hex, rgb, hsl, oklch) and an optional `children` snippet receiving the `ColorPickerContext`. The root renders its children in a customizable container and supplies their shared state. All controls are optional.

- `Gradient` (`GradientProps`) — two-axis saturation/brightness control with pointer capture and arrow-key support.
- `ColorSlider` (`ColorSliderProps`) — native hue range from 0 to 360 degrees.
- `OpacitySlider` (`OpacitySliderProps`) — native opacity range from 0 to 100, rendered when opacity is enabled.
- `Preview` (`PreviewProps`) — last accepted color over a transparency checkerboard.

The visual parts forward native element props, expose bindable `ref`, and accept a custom class. Their data slots are `color-picker-gradient`, `color-picker-color-slider`, `color-picker-opacity-slider` and `color-picker-preview`. The root slot is `color-picker`.

## Shared context

Use the snippet's `ctx` or call `ColorPicker.getColorPickerContext()` during initialization of a descendant component. The exported `ColorPickerContext`, `ColorFormat` and `ColorChannels` types describe the following API:

| Member                  | Behavior                                                                                                        |
| ----------------------- | --------------------------------------------------------------------------------------------------------------- |
| `value`                 | Bindable editable CSS text. Valid edits update the root value, and incomplete or invalid text remains editable. |
| `color`                 | Read-only last accepted CSS color in the selected format.                                                       |
| `format`                | Bindable selected format. Setting a permitted format converts the current color.                                |
| `formats`               | Read-only list of configured formats. An empty list falls back to `defaultFormat`.                              |
| `allowOpacity`          | Whether opacity editing is enabled.                                                                             |
| `opacity`               | Bindable opacity percentage from 0 to 100.                                                                      |
| `hue`                   | Bindable hue in degrees from 0 to 360.                                                                          |
| `channels`              | Read-only HSVA channels `h`, `s`, `v`, `a` (alpha from 0 to 1).                                                 |
| `opaqueColor`           | Read-only opaque hex color, useful for visual gradients.                                                        |
| `setChannels(channels)` | Updates a subset of HSVA channels and publishes the selected color.                                             |
| `setValue(value)`       | Attempts to apply a color string and returns whether it was accepted.                                           |
| `commitValue()`         | Restores the editable text to the accepted color, useful on blur.                                               |

The application controls the form labels, layout and selection UI. Use `Input.Root`, `Select.Root`, Dropdown Menu, buttons or other controls to access the context. A single-format picker for editing theme tokens uses `defaultFormat="oklch" formats={["oklch"]}`. It can omit the format selector entirely. The root still accepts external bound value changes and synchronizes every mounted control.

Built-in labels for the gradient and sliders use xvelte's localization catalog. Application-owned controls provide their own accessible names. The package source and exported types define the exact API.
