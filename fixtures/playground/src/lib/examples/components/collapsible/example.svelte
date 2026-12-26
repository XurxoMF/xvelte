<script lang="ts">
	import * as Collapsible from "$xvelte/components/collapsible/index.js";

	let open = $state(false);
</script>

<button type="button" onclick={() => (open = true)}>Open account details</button>

<Collapsible.Root bind:open>
	<Collapsible.Trigger>{open ? "Hide" : "Show"} account details</Collapsible.Trigger>
	<Collapsible.Content>
		<p>Your billing profile was updated yesterday.</p>
	</Collapsible.Content>
</Collapsible.Root>
