<script lang="ts">
	import * as ContextMenu from "$xvelte/components/context-menu/index.js";

	let action = $state("");
	let showHiddenFiles = $state(false);
	let sortOrder = $state("name");
</script>

<ContextMenu.Root>
	<ContextMenu.Trigger class="grid h-32 w-full max-w-sm place-items-center rounded-lg border border-dashed">
		Right-click the sample file
	</ContextMenu.Trigger>
	<ContextMenu.Content class="w-56">
		<ContextMenu.Label>Sample file</ContextMenu.Label>
		<ContextMenu.Item onSelect={() => (action = "Rename selected")}>
			Rename
			<ContextMenu.Shortcut>F2</ContextMenu.Shortcut>
		</ContextMenu.Item>

		<ContextMenu.Item disabled>Share</ContextMenu.Item>
		<ContextMenu.Separator />
		<ContextMenu.Item variant="danger" onSelect={() => (action = "Delete selected")}>Delete</ContextMenu.Item>
		<ContextMenu.Separator />
		<ContextMenu.CheckboxItem bind:checked={showHiddenFiles} closeOnSelect={false}>Show hidden files</ContextMenu.CheckboxItem>

		<ContextMenu.Separator />

		<ContextMenu.RadioGroup bind:value={sortOrder}>
			<ContextMenu.Group>
				<ContextMenu.GroupHeading>Sort by</ContextMenu.GroupHeading>
				<ContextMenu.RadioItem value="name">Name</ContextMenu.RadioItem>
				<ContextMenu.RadioItem value="modified">Last modified</ContextMenu.RadioItem>
				<ContextMenu.RadioItem value="size">Size</ContextMenu.RadioItem>
			</ContextMenu.Group>
		</ContextMenu.RadioGroup>
		<ContextMenu.Separator />
		<ContextMenu.Sub>
			<ContextMenu.SubTrigger inset>Move to folder</ContextMenu.SubTrigger>

			<ContextMenu.SubContent class="w-48">
				<ContextMenu.Item onSelect={() => (action = "Moved to Archive")}>Archive</ContextMenu.Item>
				<ContextMenu.Item onSelect={() => (action = "Moved to Shared")}>Shared</ContextMenu.Item>
			</ContextMenu.SubContent>
		</ContextMenu.Sub>
	</ContextMenu.Content>
</ContextMenu.Root>
<p class="mt-3 text-sm" aria-live="polite">{action}</p>
