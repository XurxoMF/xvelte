<script lang="ts">
	import * as VideoPlayer from "$xvelte/components/video-player/index.js";

	const webm = "/samples/motion.webm";
	const mp4 = "/samples/motion.mp4";
	let source = $state(webm);
	let failed = $state(false);

	function handleMediaError(event: Event) {
		if (!(event.target instanceof HTMLVideoElement)) return;
		if (source === webm) source = mp4;
		else failed = true;
	}

	function retry() {
		source = webm;
		failed = false;
	}
</script>

{#if failed}
	<p role="status">This browser could not load either video sample.</p>
	<button type="button" class="mt-3 rounded-md border px-3 py-2" onclick={retry}>Retry video</button>
{:else}
	<div onerrorcapture={handleMediaError}>
		{#key source}
			<VideoPlayer.Root src={source} poster="/samples/pattern.webp" captions="/samples/motion.vtt" />
		{/key}
	</div>
{/if}
