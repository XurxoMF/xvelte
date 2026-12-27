<script lang="ts">
	import * as DropdownMenu from "$xvelte/components/dropdown-menu/index.js";

	let action = $state("");
	let visiblePanels = $state(["activity", "files"]);
	let sortOrder = $state("name");
</script>

<DropdownMenu.Root>
	<DropdownMenu.Trigger class="rounded-md border px-3 py-2">File actions</DropdownMenu.Trigger>
	<DropdownMenu.Content class="w-56">
		<DropdownMenu.Label>Sample file</DropdownMenu.Label>
		<DropdownMenu.Item onSelect={() => (action = "Rename selected")}>
			Rename
			<DropdownMenu.Shortcut>F2</DropdownMenu.Shortcut>
		</DropdownMenu.Item>

		<DropdownMenu.Item disabled>Share</DropdownMenu.Item>
		<DropdownMenu.Separator />
		<DropdownMenu.Item variant="danger" onSelect={() => (action = "Delete selected")}>Delete</DropdownMenu.Item>
		<DropdownMenu.Separator />
		<DropdownMenu.CheckboxGroup bind:value={visiblePanels}>
			<DropdownMenu.GroupHeading>Visible panels</DropdownMenu.GroupHeading>
			<DropdownMenu.CheckboxItem value="activity" closeOnSelect={false}>Activity</DropdownMenu.CheckboxItem>
			<DropdownMenu.CheckboxItem value="files" closeOnSelect={false}>Files</DropdownMenu.CheckboxItem>
			<DropdownMenu.CheckboxItem value="comments" closeOnSelect={false}>Comments</DropdownMenu.CheckboxItem>
		</DropdownMenu.CheckboxGroup>
		<DropdownMenu.Separator />
		<DropdownMenu.RadioGroup bind:value={sortOrder}>
			<DropdownMenu.GroupHeading>Sort by</DropdownMenu.GroupHeading>
			<DropdownMenu.RadioItem value="name">Name</DropdownMenu.RadioItem>
			<DropdownMenu.RadioItem value="modified">Last modified</DropdownMenu.RadioItem>
			<DropdownMenu.RadioItem value="size">Size</DropdownMenu.RadioItem>
		</DropdownMenu.RadioGroup>
		<DropdownMenu.Separator />
		<DropdownMenu.Sub>
			<DropdownMenu.SubTrigger inset>Move to folder</DropdownMenu.SubTrigger>

			<DropdownMenu.SubContent>
				<DropdownMenu.Item onSelect={() => (action = "Moved to Archive")}>Archive</DropdownMenu.Item>
				<DropdownMenu.Item onSelect={() => (action = "Moved to Shared")}>Shared</DropdownMenu.Item>
			</DropdownMenu.SubContent>
		</DropdownMenu.Sub>
	</DropdownMenu.Content>
</DropdownMenu.Root>
<p class="mt-3 text-sm" aria-live="polite">{action}</p>
