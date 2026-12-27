<script lang="ts">
	import * as Button from "../../../src/lib/components/button/index.js";
	import * as Checkbox from "../../../src/lib/components/checkbox/index.js";
	import * as Field from "../../../src/lib/components/field/index.js";
	import * as Input from "../../../src/lib/components/input/index.js";
	import * as InputGroup from "../../../src/lib/components/input-group/index.js";
	import * as Label from "../../../src/lib/components/label/index.js";
	import * as RadioGroup from "../../../src/lib/components/radio-group/index.js";
	import * as Slider from "../../../src/lib/components/slider/index.js";
	import * as Switch from "../../../src/lib/components/switch/index.js";
	import * as Textarea from "../../../src/lib/components/textarea/index.js";
	import * as Toggle from "../../../src/lib/components/toggle/index.js";
	import * as ToggleGroup from "../../../src/lib/components/toggle-group/index.js";

	let title = $state("Initial");
	let notes = $state("");
	let inputRef = $state<HTMLInputElement | null>(null);
	let checked = $state(false);
	let mixed = $state(true);
	let enabled = $state(false);
	let pressed = $state(false);
	let radio = $state("first");
	let toggles = $state(["a"]);
	let amount = $state(20);
	let buffer = $state(60);
	let errors = $state<NonNullable<Field.ErrorProps["errors"]>>([]);
</script>

<form id="form-controls">
	<Field.Field orientation="horizontal">
		<Label.Root for="test-title">Title</Label.Root>
		<InputGroup.Root>
			<InputGroup.Addon align="inline-start">
				<InputGroup.Text>Prefix</InputGroup.Text>
				<Button.Root id="addon-action" variant="ghost" size="xs">Action</Button.Root>
			</InputGroup.Addon>
			<Input.Root id="test-title" name="title" bind:value={title} bind:ref={inputRef} aria-describedby="test-errors" />
		</InputGroup.Root>
		<Field.Error id="test-errors" {errors} />
	</Field.Field>
	<Textarea.Root id="notes" name="notes" aria-label="Notes" bind:value={notes} />
	<Input.Root id="upload" type="file" name="attachment" aria-label="Attachment" accept="image/png" multiple />
	<Checkbox.Root id="accept" aria-label="Accept" name="accept" value="yes" bind:checked bind:indeterminate={mixed} />
	<Checkbox.Root id="locked-check" aria-label="Locked" disabled />
	<Switch.Root id="enabled" aria-label="Enable" name="enabled" value="yes" bind:checked={enabled} size="sm" />
	<Toggle.Root id="pressed" aria-label="Bold" bind:pressed>Bold</Toggle.Root>
	<RadioGroup.Root name="scope" bind:value={radio}>
		<RadioGroup.Item id="radio-first" aria-label="First" value="first" />
		<RadioGroup.Item id="radio-disabled" aria-label="Disabled" value="disabled" disabled />
		<RadioGroup.Item id="radio-last" aria-label="Last" value="last" />
	</RadioGroup.Root>
	<ToggleGroup.Root type="multiple" bind:value={toggles} variant="outline" size="sm" spacing={2} orientation="vertical">
		<ToggleGroup.Item id="toggle-a" value="a">A</ToggleGroup.Item>
		<ToggleGroup.Item id="toggle-b" value="b">B</ToggleGroup.Item>
	</ToggleGroup.Root>
	<Slider.Root type="single" bind:value={amount} min={10} max={110} step={5} bufferValue={buffer} />
	<Button.Root id="focus-title" onclick={() => inputRef?.focus()}>Focus title</Button.Root>
	<Button.Root id="set-title" onclick={() => (title = "From parent")}>Set title</Button.Root>
	<Button.Root id="set-errors" onclick={() => (errors = [{ message: "Required" }, {}, { message: "Too short" }])}>Show errors</Button.Root>
	<Button.Root id="clear-errors" onclick={() => (errors = [{ message: "" }])}>Clear errors</Button.Root>
	<Button.Root id="excess-buffer" onclick={() => (buffer = 150)}>Increase buffer</Button.Root>
	<Button.Root id="disabled-button" disabled onclick={() => (title = "Unexpected")}>Disabled action</Button.Root>
</form>

<output data-value="title">{title}</output>
<output data-value="notes">{notes}</output>
<output data-value="buttons">{checked}:{mixed}:{enabled}:{pressed}</output>
<output data-value="radio">{radio}</output>
<output data-value="toggles">{toggles.join(",")}</output>
<output data-value="amount">{amount}</output>
