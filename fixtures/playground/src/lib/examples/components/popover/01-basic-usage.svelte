<script lang="ts">
	import * as Popover from "$xvelte/components/popover/index.js";
</script>

<Popover.Root>
	<Popover.Trigger>Change dimensions</Popover.Trigger>

	<Popover.Content aria-labelledby="dimensions-title" class="w-80">
		<Popover.Header>
			<Popover.Title id="dimensions-title">Dimensions</Popover.Title>
			<Popover.Description>Set the width and height for the selected layer.</Popover.Description>
		</Popover.Header>

		<label class="grid gap-1">
			<span>Width</span>
			<input class="rounded-lg border px-2 py-1" name="width" value="100%" />
		</label>

		<label class="grid gap-1">
			<span>Height</span>
			<input class="rounded-lg border px-2 py-1" name="height" value="320px" />
		</label>

		<Popover.Close>Apply</Popover.Close>
	</Popover.Content>
</Popover.Root>
