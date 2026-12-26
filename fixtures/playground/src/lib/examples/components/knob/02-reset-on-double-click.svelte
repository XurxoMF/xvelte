<script lang="ts">
	import * as Knob from "$xvelte/components/knob/index.js";

	let pan = $state(0);
</script>

<Knob.Root label="Pan" min={-50} max={50} step={1} defaultValue={0} bind:value={pan} />

<p>Double-click the knob to return to the center position.</p>
