<script lang="ts">
	import { UseMarkdown } from "$xvelte/hooks/use-markdown.svelte.js";
	import * as Markdown from "$xvelte/components/markdown/index.js";
	import * as Typography from "$xvelte/components/typography/index.js";

	let source = $state(`# Installation

Run \`bun install\`.

\`\`\`ts
const ready: boolean = true;
\`\`\``);

	const markdown = new UseMarkdown();

	$effect(() => {
		markdown.source = source;
	});
</script>

<label class="mb-4 grid gap-2">
	Markdown source
	<textarea rows={6} bind:value={source} class="rounded-md border p-3 font-(family-name:--xvelte-font-mono)"></textarea>
</label>

<Typography.Prose>
	<Markdown.Root ast={markdown.current} />
</Typography.Prose>
