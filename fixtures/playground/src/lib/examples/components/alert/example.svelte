<script lang="ts">
	import * as Alert from "$xvelte/components/alert/index.js";

	let visible = $state(true);
</script>

{#if visible}
	<Alert.Root>
		<Alert.Title>Draft restored</Alert.Title>
		<Alert.Description>Your unsent changes were recovered.</Alert.Description>

		<Alert.Action>
			<button type="button" class="rounded px-2 py-1 text-sm underline" onclick={() => (visible = false)}>Dismiss</button>
		</Alert.Action>
	</Alert.Root>
{/if}
