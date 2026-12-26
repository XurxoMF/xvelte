<script lang="ts">
	import * as Item from "$xvelte/components/item/index.js";
</script>

<Item.Root variant="outline">
	<Item.Content>
		<Item.Title>Deployment complete</Item.Title>
		<Item.Description>The production site is running version 2.4.0.</Item.Description>
	</Item.Content>

	<Item.Actions>
		<button type="button">View details</button>
	</Item.Actions>
</Item.Root>
