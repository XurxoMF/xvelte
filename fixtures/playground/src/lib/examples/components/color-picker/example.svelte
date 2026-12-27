<script lang="ts">
	import * as ColorPicker from "$xvelte/components/color-picker/index.js";
	import * as Input from "$xvelte/components/input/index.js";
	import * as Select from "$xvelte/components/select/index.js";
	let color = $state("oklch(0.65 0.2 240)");
</script>

<ColorPicker.Root bind:value={color} allowOpacity defaultFormat="oklch" class="w-full">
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
