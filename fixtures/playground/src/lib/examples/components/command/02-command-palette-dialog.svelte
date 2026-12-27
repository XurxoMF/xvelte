<script lang="ts">
	import * as Command from "$xvelte/components/command/index.js";

	let open = $state(false);

	function handleKeydown(event: KeyboardEvent) {
		if (event.key.toLowerCase() === "k" && (event.metaKey || event.ctrlKey)) {
			event.preventDefault();
			open = !open;
		}
	}

	let loading = $state(false);
	let selected = $state("");
</script>

<svelte:document onkeydown={handleKeydown} />

<div class="flex flex-wrap items-center gap-3">
	<button type="button" class="rounded-md border px-3 py-2" onclick={() => (open = true)}>Open command palette</button>
	<label class="flex items-center gap-2 text-sm"><input type="checkbox" bind:checked={loading} /> Simulate loading</label>
	<output id="command-result">{selected}</output>
</div>

<Command.Dialog bind:open label="Command palette commands" title="Command palette" description="Search for an action to run">
	<Command.Input placeholder="Search actions..." autofocus />

	<Command.List aria-label="Actions" aria-busy={loading}>
		{#if loading}
			<Command.Loading progress={60}>Loading commands…</Command.Loading>
		{:else}
			<Command.Empty>No actions found.</Command.Empty>

			<Command.Group value="navigation">
				{#snippet heading()}
					<Command.GroupHeading>Navigation</Command.GroupHeading>
				{/snippet}
				<Command.LinkItem value="open-dashboard" href="#command-result" onclick={() => (selected = "Dashboard")}>
					Dashboard <Command.Shortcut>G D</Command.Shortcut>
				</Command.LinkItem>
				<Command.LinkItem value="open-settings" href="#command-result" onclick={() => (selected = "Settings")}>
					Settings <Command.Shortcut>G S</Command.Shortcut>
				</Command.LinkItem>
			</Command.Group>
			<Command.Separator />
			<Command.Group value="commands">
				{#snippet heading()}
					<Command.GroupHeading>Commands</Command.GroupHeading>
				{/snippet}
				<Command.Item value="close" onSelect={() => (open = false)}>Close palette</Command.Item>
			</Command.Group>
		{/if}
	</Command.List>
</Command.Dialog>
