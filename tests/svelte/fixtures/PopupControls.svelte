<script lang="ts">
	import * as AlertDialog from "../../../src/lib/components/alert-dialog/index.js";
	import * as Command from "../../../src/lib/components/command/index.js";
	import * as Dialog from "../../../src/lib/components/dialog/index.js";
	import * as Dropdown from "../../../src/lib/components/dropdown-menu/index.js";
	import * as Popover from "../../../src/lib/components/popover/index.js";
	import * as Select from "../../../src/lib/components/select/index.js";
	import * as Sheet from "../../../src/lib/components/sheet/index.js";

	let select = $state("apple");
	let selectedFruit = $state<string[]>(["apple"]);
	let checkedActions = $state<string[]>([]);
	let confirm = $state(0);
	let command = $state("");
	let menu = $state("");
</script>

<Dialog.Root>
	<Dialog.Trigger id="open-dialog">Open dialog</Dialog.Trigger>
	<Dialog.Content>
		<Dialog.Header>
			<Dialog.Title>Dialog title</Dialog.Title>
			<Dialog.Description>Dialog description</Dialog.Description>
		</Dialog.Header>
		<Dialog.Footer><Dialog.Close id="close-dialog">Done</Dialog.Close></Dialog.Footer>
	</Dialog.Content>
</Dialog.Root>

<AlertDialog.Root>
	<AlertDialog.Trigger id="open-alert">Ask for confirmation</AlertDialog.Trigger>
	<AlertDialog.Content size="sm">
		<AlertDialog.Title>Confirm changes</AlertDialog.Title>
		<AlertDialog.Description>Updates the selection.</AlertDialog.Description>
		<AlertDialog.Footer>
			<AlertDialog.Cancel id="cancel-alert">Cancel</AlertDialog.Cancel>
			<AlertDialog.Action id="confirm-alert" onclick={() => confirm++}>Confirm</AlertDialog.Action>
		</AlertDialog.Footer>
	</AlertDialog.Content>
</AlertDialog.Root>

<Sheet.Root>
	<Sheet.Trigger id="open-sheet">Open sheet</Sheet.Trigger>
	<Sheet.Content side="left" showCloseButton={false}>
		<Sheet.Header><Sheet.Title>Sheet title</Sheet.Title><Sheet.Description>Sheet description</Sheet.Description></Sheet.Header>
		<Sheet.Close id="close-sheet">Close sheet</Sheet.Close>
	</Sheet.Content>
</Sheet.Root>

<Popover.Root>
	<Popover.Trigger id="open-popover">Show options</Popover.Trigger>
	<Popover.Content>
		<Popover.Header><Popover.Title>Options</Popover.Title><Popover.Description>Additional settings</Popover.Description></Popover.Header>
		<Popover.Close id="close-popover">Done</Popover.Close>
	</Popover.Content>
</Popover.Root>

<Select.Root type="single" bind:value={select}>
	<Select.Trigger id="open-select" aria-label="Fruit">{select}</Select.Trigger>
	<Select.Content>
		<Select.Item id="select-apple" value="apple" label="Apple" />
		<Select.Item id="select-pear" value="pear" label="Pear" />
		<Select.Item id="select-peach" value="peach" label="Peach" disabled />
	</Select.Content>
</Select.Root>

<Select.Root type="multiple" bind:value={selectedFruit}>
	<Select.Trigger id="open-multi-select" aria-label="Fruits">{selectedFruit.join(",")}</Select.Trigger>
	<Select.Content>
		<Select.Item id="multi-apple" value="apple" label="Apple" />
		<Select.Item id="multi-pear" value="pear" label="Pear" />
		<Select.Item id="multi-peach" value="peach" label="Peach" disabled />
	</Select.Content>
</Select.Root>

<Dropdown.Root>
	<Dropdown.Trigger id="open-menu">Actions</Dropdown.Trigger>
	<Dropdown.Content>
		<Dropdown.Item id="menu-rename" onSelect={() => (menu = "rename")}>Rename</Dropdown.Item>
		<Dropdown.Item disabled>Unavailable</Dropdown.Item>
		<Dropdown.CheckboxGroup bind:value={checkedActions}>
			<Dropdown.CheckboxItem id="menu-pinned" value="pinned" closeOnSelect={false}>Pinned</Dropdown.CheckboxItem>
			<Dropdown.CheckboxItem id="menu-archived" value="archived" disabled>Archived</Dropdown.CheckboxItem>
			<Dropdown.CheckboxItem id="menu-read" value="read" closeOnSelect={false}>Read</Dropdown.CheckboxItem>
		</Dropdown.CheckboxGroup>
	</Dropdown.Content>
</Dropdown.Root>

<Command.Root label="Workspace commands">
	<Command.Input id="command-search" />
	<Command.List>
		<Command.Empty>Nothing found</Command.Empty>
		<Command.Group value="tasks">
			{#snippet heading()}
				<Command.GroupHeading>Tasks</Command.GroupHeading>
			{/snippet}
			<Command.Item id="command-build" value="build" onSelect={() => (command = "build")}>Build</Command.Item>
			<Command.Item id="command-test" value="test" onSelect={() => (command = "test")}>Test</Command.Item>
			<Command.Item value="open-terminal">Open terminal</Command.Item>
		</Command.Group>
		<Command.Group value="tools">
			{#snippet heading()}
				<Command.GroupHeading>Tools</Command.GroupHeading>
			{/snippet}
			<Command.Item value="terminal">Terminal</Command.Item>
		</Command.Group>
	</Command.List>
</Command.Root>

<output data-value="confirm">{confirm}</output>
<output data-value="command">{command}</output>
<output data-value="menu">{menu}</output>
<output data-value="checked-actions">{checkedActions.join(",")}</output>
