<script lang="ts">
	import * as ColorPicker from "../../../src/lib/components/color-picker/index.js";

	let value = $state("#ff0000");
	let allowOpacity = $state(true);
	let formats = $state<ColorPicker.ColorFormat[]>(["hex", "rgb"]);
</script>

<ColorPicker.Root bind:value {allowOpacity} {formats}>
	{#snippet children(context)}
		<input id="color-value" aria-label="Color value" bind:value={context.value} onblur={() => context.commitValue()} />
		<ColorPicker.Gradient />
		<ColorPicker.ColorSlider />
		<ColorPicker.OpacitySlider />
		<ColorPicker.Preview />
		<output data-opacity>{context.opacity}</output>
		<output data-format>{context.format}</output>
		<button type="button" data-action="set-opacity" onclick={() => (context.opacity = 0)}>Set opacity to zero</button>
	{/snippet}
</ColorPicker.Root>

<output data-color>{value}</output>
<button type="button" data-action="set-blue" onclick={() => (value = "#0000ff80")}>Set parent color</button>
<button type="button" data-action="disable-opacity" onclick={() => (allowOpacity = false)}>Disable opacity</button>
<button type="button" data-action="use-rgb" onclick={() => (formats = ["rgb"])}>Use RGB</button>
