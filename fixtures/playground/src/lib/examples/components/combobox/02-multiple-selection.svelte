<script lang="ts">
	import * as Combobox from "$xvelte/components/combobox/index.js";

	const permissions = [
		{ value: "read", label: "Read" },
		{ value: "comment", label: "Comment" },
		{ value: "edit", label: "Edit" }
	];

	let selected = $state<string[]>([]);
	let summary = $derived(selected.length === 0 ? "Choose permissions" : `${selected.length} selected`);
</script>

<Combobox.Root type="multiple" bind:value={selected}>
	<Combobox.Trigger>{summary}</Combobox.Trigger>

	<Combobox.Content>
		<Combobox.Input placeholder="Search permissions..." />
		<Combobox.Empty>No permission found.</Combobox.Empty>

		<Combobox.List>
			{#each permissions as permission (permission.value)}
				<Combobox.Item value={permission.value}>{permission.label}</Combobox.Item>
			{/each}
		</Combobox.List>
	</Combobox.Content>
</Combobox.Root>
