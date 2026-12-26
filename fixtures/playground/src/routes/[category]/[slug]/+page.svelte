<script lang="ts">
	import type { PageProps } from "./$types";

	let { data }: PageProps = $props();
	let revision = $state(0);
</script>

<svelte:head>
	<title>{data.slug} · xvelte Playground</title>
</svelte:head>

<header class="mb-8 flex flex-wrap items-end justify-between gap-4">
	<div>
		<p class="text-sm font-medium text-muted-foreground">{data.category.label}</p>
		<h1 class="mt-1 text-3xl font-semibold tracking-tight sm:text-4xl">{data.slug}</h1>
	</div>
	<button type="button" class="rounded-md border bg-card px-3 py-1.5 text-sm hover:bg-muted" onclick={() => revision++}>Reset examples</button>
</header>

{#key `${data.category.id}/${data.slug}/${revision}`}
	<div class="grid gap-6">
		{#each data.demos as demo (demo.name)}
			<section class="min-w-0 rounded-xl border shadow-sm">
				{#if data.demos.length > 1}
					<h2 class="border-b px-5 py-3 text-sm font-medium capitalize">{demo.name.replace(/^\d+-/, "").replaceAll("-", " ")}</h2>
				{/if}
				<div class="min-w-0 p-4 sm:p-6" data-example={demo.name}>
					<demo.component />
				</div>
			</section>
		{/each}
	</div>
{/key}
