<script lang="ts">
	import * as Slider from "$xvelte/components/slider/index.js";

	let position = $state(32);
	let buffered = $state(68);
</script>

<Slider.Root type="single" bind:value={position} bufferValue={buffered} min={0} max={100} thumbLabel="Playback position" />
