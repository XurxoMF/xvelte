<script lang="ts">
	import * as InputGroup from "$xvelte/components/input-group/index.js";

	let query = $state("");
	let result = $state("");

	function search(event: SubmitEvent) {
		event.preventDefault();
		result = query.trim() ? `Search submitted for “${query.trim()}”.` : "Enter a search term.";
	}
</script>

<form class="grid max-w-sm gap-1.5" onsubmit={search}>
	<label for="site-search" class="text-sm font-medium">Search documentation</label>

	<InputGroup.Root>
		<InputGroup.Input id="site-search" name="query" type="search" bind:value={query} />
		<InputGroup.Addon align="inline-end">
			<InputGroup.Button type="submit" variant="secondary" size="sm">Search</InputGroup.Button>
		</InputGroup.Addon>
	</InputGroup.Root>
	<output class="text-sm text-muted-foreground">{result}</output>
</form>
