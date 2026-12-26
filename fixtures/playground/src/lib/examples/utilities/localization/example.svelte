<script lang="ts">
	import * as Audio from "$xvelte/components/audio-player/index.js";
	import { LocalizationProvider } from "$xvelte/localization/index.js";

	let translated = $state(false);
	const messages = $derived(
		translated
			? { xvelte_audio_play: () => "Reproduire", xvelte_audio_pause: () => "Mettre en pause", xvelte_audio_seek: () => "Position de lecture" }
			: {}
	);
</script>

<label class="mb-3 flex items-center gap-2"><input type="checkbox" bind:checked={translated} /> Use French playback labels</label>
<LocalizationProvider locale={translated ? "fr" : "en"} {messages}>
	<Audio.Root src="/samples/tone.mp3" class="flex max-w-lg items-center gap-3">
		<Audio.PlayButton />
		<Audio.Slider class="flex-1" />
	</Audio.Root>
</LocalizationProvider>
