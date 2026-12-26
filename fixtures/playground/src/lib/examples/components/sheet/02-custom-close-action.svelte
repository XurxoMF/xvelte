<script lang="ts">
	import * as Sheet from "$xvelte/components/sheet/index.js";
</script>

<Sheet.Root>
	<Sheet.Trigger class="rounded-md border px-3 py-2">Share report</Sheet.Trigger>
	<Sheet.Content showCloseButton={false}>
		<Sheet.Header>
			<Sheet.Title>Share report</Sheet.Title>
			<Sheet.Description>Choose who can access this report.</Sheet.Description>
		</Sheet.Header>

		<div class="px-4">Sharing controls</div>

		<Sheet.Footer>
			<Sheet.Close>
				{#snippet child({ props })}
					<button type="button" {...props}>Done</button>
				{/snippet}
			</Sheet.Close>
		</Sheet.Footer>
	</Sheet.Content>
</Sheet.Root>
