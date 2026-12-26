<script lang="ts">
	import { categories, pages } from "../lib/examples.js";
</script>

<svelte:head>
	<title>xvelte Playground</title>
</svelte:head>

<h1 class="text-3xl font-semibold tracking-tight sm:text-4xl">xvelte Playground</h1>
<p class="mt-2 text-muted-foreground">Open an example to try it. Changes to the library appear here when you save.</p>

{#each categories as category (category.id)}
	<section class="mt-8">
		<h2 class="mb-3 text-lg font-semibold">{category.label}</h2>
		<ul class="grid gap-2 sm:grid-cols-2 xl:grid-cols-3">
			{#each pages.filter((entry) => entry.category === category.id) as { slug } (slug)}
				<li><a class="block rounded-lg border bg-card px-4 py-2.5 text-sm hover:bg-accent" href="/{category.id}/{slug}">{slug}</a></li>
			{/each}
		</ul>
	</section>
{/each}
