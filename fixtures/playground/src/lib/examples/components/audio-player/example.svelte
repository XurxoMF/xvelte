<script lang="ts">
	import * as AudioPlayer from "$xvelte/components/audio-player/index.js";
</script>

<AudioPlayer.Root src="/samples/tone.mp3" role="group" aria-labelledby="track-title" class="max-w-lg p-4">
	<div class="mb-4 min-w-0">
		<p id="track-title" class="truncate font-medium">Test tone</p>
		<p class="truncate text-sm text-muted-foreground">Five-second audio sample</p>
	</div>

	<div class="flex items-center gap-3">
		<AudioPlayer.PlayButton />

		<div class="grid flex-1 gap-2">
			<AudioPlayer.Slider />
			<AudioPlayer.Time />
		</div>

		<AudioPlayer.Volume />
	</div>
</AudioPlayer.Root>
