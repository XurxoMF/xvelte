<script lang="ts">
	import * as List from "$xvelte/components/list/index.js";
</script>

<List.Root>
	<List.Item>
		Frontend
		<List.Root spacing="compact">
			<List.Item>Svelte</List.Item>
			<List.Item>Tailwind CSS</List.Item>
		</List.Root>
	</List.Item>

	<List.Item>
		Release process
		<List.Root variant="ordered" spacing="compact">
			<List.Item>Build</List.Item>
			<List.Item>Verify</List.Item>
			<List.Item>Deploy</List.Item>
		</List.Root>
	</List.Item>
</List.Root>
