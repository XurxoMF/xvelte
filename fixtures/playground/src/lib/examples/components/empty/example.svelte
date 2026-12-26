<script lang="ts">
	import * as Empty from "$xvelte/components/empty/index.js";

	let query = $state("archived invoices");
</script>

<Empty.Root aria-live="polite">
	<Empty.Header>
		<Empty.Media variant="icon">
			<span aria-hidden="true">🔎</span>
		</Empty.Media>

		<Empty.Title role="heading" aria-level={2}>No matching documents</Empty.Title>
		<Empty.Description>No documents matched “{query}”. Try a shorter search or clear the current filters.</Empty.Description>
	</Empty.Header>

	<Empty.Content>
		<button type="button" onclick={() => (query = "")}>Clear search</button>
	</Empty.Content>
</Empty.Root>
