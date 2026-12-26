<script lang="ts">
	import * as Item from "$xvelte/components/item/index.js";
</script>

<Item.Root variant="outline">
	<Item.Header>
		<span>Build #1842</span>
		<time datetime="2026-08-15T10:30:00Z">10:30</time>
	</Item.Header>

	<Item.Media variant="image"><img src="/samples/pattern.webp" alt="" /></Item.Media>
	<Item.Content>
		<Item.Title>Production deployment</Item.Title>
		<Item.Description>Completed successfully in 42 seconds.</Item.Description>
	</Item.Content>

	<Item.Footer>
		<span>main</span>
		<span>8f31c2a</span>
	</Item.Footer>
</Item.Root>
