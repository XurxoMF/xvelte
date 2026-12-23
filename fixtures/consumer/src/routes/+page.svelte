<script lang="ts">
	import * as Button from "@xurxomf/xvelte/components/button";
	import * as Checkbox from "@xurxomf/xvelte/components/checkbox";
	import * as Spinner from "@xurxomf/xvelte/components/spinner";
	import * as ColorPicker from "@xurxomf/xvelte/components/color-picker";
	import * as Dialog from "@xurxomf/xvelte/components/dialog";
	import * as Input from "@xurxomf/xvelte/components/input";
	import * as Select from "@xurxomf/xvelte/components/select";
	let color = $state("oklch(0.65 0.2 240)");
	let checked = $state(true);
	let formats = $state<readonly ColorPicker.ColorFormat[]>(["oklch"]);
</script>

<main class="mx-auto flex max-w-lg flex-col gap-4 p-6">
	<h1 class="text-xl font-semibold">Xvelte consumer fixture</h1>
	<Button.Root>Installed button</Button.Root>
	<Checkbox.Root bind:checked aria-label="Check" />
	<Spinner.Root />
	<Dialog.Root>
		<Dialog.Trigger>Open dialog</Dialog.Trigger>
		<Dialog.Content><Dialog.Title>Dialog</Dialog.Title><Dialog.Description>Packaged dialog content.</Dialog.Description></Dialog.Content>
	</Dialog.Root>
	<ColorPicker.Root bind:value={color} allowOpacity defaultFormat="oklch" {formats}>
		{#snippet children(ctx)}
			<ColorPicker.Gradient />
			<div class="flex items-center gap-3">
				<ColorPicker.Preview />
				<div class="flex flex-1 flex-col gap-3"><ColorPicker.ColorSlider /><ColorPicker.OpacitySlider /></div>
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
					<Input.Root aria-label="Color opacity" type="number" min={0} max={100} class="w-20" bind:value={ctx.opacity} />
				{/if}
			</div>
		{/snippet}
	</ColorPicker.Root>
	<output>{color}</output>
	<Button.Root onclick={() => (formats = formats.length > 1 ? ["oklch"] : ["hex", "rgb", "hsl", "oklch"])}>Toggle color formats</Button.Root>
	<Button.Root onclick={() => (color = "oklch(0.7 0.15 180 / 0.5)")}>Set external color</Button.Root>
</main>
