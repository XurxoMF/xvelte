<script lang="ts">
	import { useHighlightedCode } from "../../hooks/use-highlighted-code.svelte.js";

	import * as CodeBlock from "../code-block/index.js";

	let {
		code,
		language = "text",
		showCopyButton = true
	}: { code: string; language?: string | undefined; showCopyButton?: boolean | undefined } = $props();

	const lines = useHighlightedCode(
		() => code,
		() => language
	);
</script>

<CodeBlock.Root>
	{#if showCopyButton}
		<CodeBlock.Actions>
			<CodeBlock.CopyButton value={code} />
		</CodeBlock.Actions>
	{/if}

	<CodeBlock.Content>
		{#each lines.current as line, index (index)}
			<CodeBlock.Line code={line} />
		{/each}
	</CodeBlock.Content>
</CodeBlock.Root>
