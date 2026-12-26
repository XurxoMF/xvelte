<script lang="ts">
	import { UseFrecency } from "$xvelte/hooks/use-frecency.svelte.js";

	const recentProjects = new UseFrecency("xvelte-playground-recent-projects", {}, { maxItems: 5 });
	const projects = [
		{ id: "atlas", name: "Atlas" },
		{ id: "harbor", name: "Harbor" },
		{ id: "northstar", name: "Northstar" }
	];

	function openProject(id: string) {
		recentProjects.use(id);
	}
</script>

<div class="mb-4 flex flex-wrap gap-2">
	{#each projects as project (project.id)}
		<button type="button" class="rounded-md border px-3 py-2" onclick={() => openProject(project.id)}>{project.name}</button>
	{/each}
	<button type="button" class="rounded-md border px-3 py-2" onclick={() => recentProjects.clear()}>Clear history</button>
</div>
<p class="mb-2 text-sm text-muted-foreground">Projects ordered by frequency and recency</p>
<ul class="list-decimal pl-5">
	{#each recentProjects.items as id}
		{const project = $derived(projects.find((item) => item.id === id))}
		{#if project}
			<li><button type="button" onclick={() => openProject(id)}>{project.name}</button></li>
		{/if}
	{/each}
</ul>
