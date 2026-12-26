<script lang="ts">
	import { useHighlightedCode } from "$xvelte/hooks/use-highlighted-code.svelte.js";

	import * as CodeBlock from "$xvelte/components/code-block/index.js";

	const source = `function greet(name: string) {
	return \`Hello, \${name}!\`;
}`;

	const lines = useHighlightedCode(
		() => source,
		() => "typescript"
	);
</script>

<CodeBlock.Root>
	<CodeBlock.Header>
		<CodeBlock.Title>greet.ts</CodeBlock.Title>
		<CodeBlock.Actions><CodeBlock.CopyButton value={source} /></CodeBlock.Actions>
	</CodeBlock.Header>
	<CodeBlock.Content lineNumbers>
		{#each lines.current as line, index (index)}
			<CodeBlock.Line code={line} />
		{/each}
	</CodeBlock.Content>
	<CodeBlock.Footer>TypeScript · {source.split("\n").length} lines</CodeBlock.Footer>
</CodeBlock.Root>
