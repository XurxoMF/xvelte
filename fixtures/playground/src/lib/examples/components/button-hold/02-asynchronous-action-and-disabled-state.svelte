<script lang="ts">
	import * as ButtonHold from "$xvelte/components/button-hold/index.js";

	let deleting = $state(false);
	let deleted = $state(false);

	async function deleteProject() {
		deleting = true;
		await new Promise((resolve) => setTimeout(resolve, 600));
		deleted = true;
		deleting = false;
	}
</script>

{#if deleted}
	<p>Project deleted.</p>
	<button type="button" onclick={() => (deleted = false)}>Restore project</button>
{:else}
	<ButtonHold.Root
		disabled={deleting}
		variant="danger"
		duration={2000}
		onComplete={() => {
			void deleteProject();
		}}
	>
		{deleting ? "Deleting…" : "Hold to delete project"}
	</ButtonHold.Root>
{/if}
