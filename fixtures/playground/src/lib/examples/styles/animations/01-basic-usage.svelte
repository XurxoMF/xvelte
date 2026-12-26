<script lang="ts">
	let replay = $state(0);
</script>

<button type="button" class="mb-3 rounded-md border px-3 py-2" onclick={() => replay++}>Replay entrance</button>
{#key replay}
	<div class="animate-in rounded-lg bg-muted p-4 animation-duration-300 animation-ease-out fade-in-0 zoom-in-95 slide-in-from-bottom-4">
		Fade, scale and slide in together
	</div>
{/key}
