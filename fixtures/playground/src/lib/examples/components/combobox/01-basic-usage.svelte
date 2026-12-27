<script lang="ts">
	import * as Combobox from "$xvelte/components/combobox/index.js";

	const frameworks = [
		{ value: "sveltekit", label: "SvelteKit" },
		{ value: "astro", label: "Astro" },
		{ value: "nuxt", label: "Nuxt" },
		{ value: "next", label: "Next.js" }
	];

	let framework = $state("");
	let frameworkLabel = $derived(frameworks.find((item) => item.value === framework)?.label ?? "Select a framework");

	let loading = $state(false);
</script>

<label class="mb-3 flex items-center gap-2 text-sm"><input type="checkbox" bind:checked={loading} /> Simulate loading</label>

<Combobox.Root bind:value={framework}>
	<Combobox.Trigger>{frameworkLabel}</Combobox.Trigger>

	<Combobox.Content>
		<Combobox.Input placeholder="Search frameworks..." />

		<Combobox.List aria-busy={loading}>
			{#if loading}
				<Combobox.Loading progress={70}>Refreshing frameworks…</Combobox.Loading>
			{:else}
				<Combobox.Empty>No framework found.</Combobox.Empty>
				<Combobox.Group value="frameworks">
					{#snippet heading()}
						<Combobox.GroupHeading>Frameworks</Combobox.GroupHeading>
					{/snippet}
					{#each frameworks as item (item.value)}
						<Combobox.Item value={item.value}>{item.label}</Combobox.Item>
					{/each}
				</Combobox.Group>
				<Combobox.Separator />
				<Combobox.Group value="other">
					{#snippet heading()}
						<Combobox.GroupHeading>Other</Combobox.GroupHeading>
					{/snippet}
					<Combobox.Item value="vanilla">Vanilla JavaScript</Combobox.Item>
				</Combobox.Group>
			{/if}
		</Combobox.List>
	</Combobox.Content>
</Combobox.Root>
