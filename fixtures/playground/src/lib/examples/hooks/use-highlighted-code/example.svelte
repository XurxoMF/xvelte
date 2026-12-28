<script lang="ts">
	import * as CodeBlock from "$xvelte/components/code-block/index.js";
	import { useHighlightedCode } from "$xvelte/hooks/use-highlighted-code.svelte.js";
	let language = $state("svelte");
	let source = $state("<h1>Hello</h1>");

	const lines = useHighlightedCode(
		() => source,
		() => language
	);

	const languages = ["svelte", "typescript", "text"];
</script>

<div class="mb-3 grid gap-3">
	<label class="grid gap-1">
		Language
		<select bind:value={language} class="w-fit rounded-md border p-2">
			{#each languages as option (option)}<option value={option}>{option}</option>{/each}
		</select>
	</label>
	<label class="grid gap-1">
		Source
		<textarea rows={4} bind:value={source} class="rounded-md border p-3 font-(family-name:--xvelte-font-mono)"></textarea>
	</label>
</div>
<CodeBlock.Root>
	<CodeBlock.Content lineNumbers>
		{#each lines.current as line, index (index)}<CodeBlock.Line code={line} />{/each}
	</CodeBlock.Content>
</CodeBlock.Root>
