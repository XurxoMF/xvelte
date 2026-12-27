<script lang="ts">
	import * as Command from "$xvelte/components/command/index.js";

	let result = $state("");

	function runCommand(command: string) {
		result = command;
	}
</script>

<Command.Root label="Workspace commands" class="max-w-md border shadow-md">
	<Command.Input placeholder="Search workspace commands..." />

	<Command.List aria-label="Workspace commands">
		<Command.Empty>No commands found.</Command.Empty>

		<Command.Group value="workspace">
			{#snippet heading()}
				<Command.GroupHeading>Workspace</Command.GroupHeading>
			{/snippet}
			<Command.Item value="create-project" onSelect={() => runCommand("create-project")}>Create project</Command.Item>
			<Command.Item value="open-project" onSelect={() => runCommand("open-project")}>Open project</Command.Item>
			<Command.Item value="archive-project" disabled>Archive project</Command.Item>
		</Command.Group>
	</Command.List>
</Command.Root>
<p class="mt-3 text-sm text-muted-foreground" aria-live="polite">Last command: {result || "None"}</p>
