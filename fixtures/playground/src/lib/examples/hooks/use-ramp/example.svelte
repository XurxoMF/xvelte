<script lang="ts">
	import { onDestroy } from "svelte";

	import { useRamp } from "$xvelte/hooks/use-ramp.svelte.js";

	let value = $state(0);
	const maximum = 100;

	const ramp = useRamp({
		increment: () => value++,
		canRamp: () => value < maximum
	});

	onDestroy(ramp.reset);
</script>

<button
	type="button"
	class="rounded-md border px-3 py-2"
	onclick={(event) => {
		if (!event.detail && value < maximum) value++;
	}}
	disabled={value >= maximum}
	onpointerdown={() => ramp.start()}
	onpointerup={ramp.reset}
	onpointercancel={ramp.reset}
	onpointerleave={ramp.reset}
>
	Increase continuously
</button>

<output class="mx-3 tabular-nums" aria-live="polite">{value}</output>
<button type="button" class="rounded-md border px-3 py-2" onclick={() => (value = 0)}>Reset value</button>
