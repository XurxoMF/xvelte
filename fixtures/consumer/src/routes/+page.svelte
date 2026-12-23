<script lang="ts">
	import * as Button from "@xurxomf/xvelte/components/button";
	import * as Checkbox from "@xurxomf/xvelte/components/checkbox";
	import * as Spinner from "@xurxomf/xvelte/components/spinner";
	import * as ColorPicker from "@xurxomf/xvelte/components/color-picker";
	import * as Dialog from "@xurxomf/xvelte/components/dialog";
	let color = $state("oklch(0.65 0.2 240)");
	let checked = $state(true);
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
	<ColorPicker.Root bind:value={color} allowOpacity defaultFormat="oklch" formats={["oklch"]}>
		<ColorPicker.Saturation />
		<div class="flex items-center gap-3">
			<ColorPicker.Preview />
			<div class="flex flex-1 flex-col gap-3"><ColorPicker.Hue /><ColorPicker.Alpha /></div>
		</div>
		<div class="flex gap-2"><ColorPicker.Format /><ColorPicker.Input /><ColorPicker.AlphaInput /></div>
	</ColorPicker.Root>
	<output>{color}</output>
</main>
