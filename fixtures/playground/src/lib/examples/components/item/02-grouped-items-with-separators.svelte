<script lang="ts">
	import * as Item from "$xvelte/components/item/index.js";
</script>

<Item.Group aria-label="Recent activity">
	<Item.Root role="listitem">
		<Item.Content>
			<Item.Title>Invoice paid</Item.Title>
			<Item.Description>Invoice INV-2048 was paid in full.</Item.Description>
		</Item.Content>
	</Item.Root>

	<Item.Separator decorative />

	<Item.Root role="listitem">
		<Item.Content>
			<Item.Title>Member invited</Item.Title>
			<Item.Description>Alex was invited to the workspace.</Item.Description>
		</Item.Content>
	</Item.Root>
</Item.Group>
