<script lang="ts">
	import { onDestroy, untrack } from "svelte";
	import * as TableOfContents from "$xvelte/components/table-of-contents/index.js";
	import { UseToc } from "$xvelte/hooks/use-toc.svelte.js";

	const headings = new UseToc();
	let article = $state<HTMLElement>();
	let showNotes = $state(false);

	$effect(() => {
		const element = article;
		untrack(() => (headings.ref = element));
	});
	onDestroy(() => headings.destroy());
</script>

<button type="button" class="mb-4 rounded-md border px-3 py-2" aria-pressed={showNotes} onclick={() => (showNotes = !showNotes)}>
	Toggle notes section
</button>
<div class="grid gap-6 sm:grid-cols-[10rem_minmax(0,1fr)]">
	<nav aria-label="On this page">
		<TableOfContents.Root toc={headings.current} />
	</nav>
	<article bind:this={article} class="space-y-16">
		<section>
			<h2 id="overview" class="font-semibold">Overview</h2>
			<p class="text-sm text-muted-foreground">The list follows the headings in this article.</p>
		</section>
		<section>
			<h3 id="installation" class="font-semibold">Installation</h3>
			<p class="text-sm text-muted-foreground">Install the library to start using its components.</p>
		</section>
		{#if showNotes}
			<section>
				<h3 id="notes" class="font-semibold">Notes</h3>
				<p class="text-sm text-muted-foreground">The hook detects this heading when it is inserted.</p>
			</section>
		{/if}
		<section data-toc-ignore><h3>Ignored heading</h3></section>
	</article>
</div>
