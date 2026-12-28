<script lang="ts">
	import { UseMarkdown } from "$xvelte/hooks/use-markdown.svelte.js";

	let source = $state("# Overview");
	const markdown = new UseMarkdown();

	$effect(() => {
		markdown.source = source;
	});
</script>

<label class="mb-3 grid gap-2">
	Markdown source
	<textarea rows={5} bind:value={source} class="rounded-md border p-3 font-(family-name:--xvelte-font-mono)"></textarea>
</label>
<pre class="max-h-80 overflow-auto rounded-md bg-muted p-3">{JSON.stringify(markdown.current, null, 2)}</pre>
