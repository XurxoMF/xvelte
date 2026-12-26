<script lang="ts">
	import { onDestroy, untrack } from "svelte";
	import * as TableOfContents from "$xvelte/components/table-of-contents/index.js";
	import { UseToc } from "$xvelte/hooks/use-toc.svelte.js";

	const headings = new UseToc();
	let article = $state<HTMLElement>();

	$effect(() => {
		const element = article;
		untrack(() => (headings.ref = element));
	});
	onDestroy(() => headings.destroy());
</script>

<div class="grid gap-8 lg:grid-cols-[14rem_1fr]">
	<nav aria-label="On this page">
		<TableOfContents.Root toc={headings.current} />
	</nav>

	<article bind:this={article} class="space-y-6">
		<h1 id="overview">Overview</h1>
		<p>Introduction.</p>
		<h2 id="installation">Installation</h2>
		<p>Installation instructions.</p>
		<h2 id="usage">Usage</h2>
		<p>Usage instructions.</p>
	</article>
</div>
