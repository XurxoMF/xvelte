<script lang="ts">
	import * as icons from "$xvelte/icons.js";

	let filter = $state("");
	const entries = $derived(Object.entries(icons).filter(([name]) => name.toLowerCase().includes(filter.toLowerCase())));
</script>

<label class="mb-4 grid max-w-sm gap-2">
	Filter semantic icons
	<input type="search" bind:value={filter} class="rounded-md border px-3 py-2" />
</label>
<ul class="grid gap-2 sm:grid-cols-2 xl:grid-cols-3">
	{#each entries as [name, Icon] (name)}
		<li class="flex min-w-0 items-center gap-2 rounded-md border p-2 text-sm">
			<Icon class="size-5 shrink-0" aria-hidden="true" /><span class="break-all">{name}</span>
		</li>
	{/each}
</ul>
