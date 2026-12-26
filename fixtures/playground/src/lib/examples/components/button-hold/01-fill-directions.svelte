<script lang="ts">
	import * as ButtonHold from "$xvelte/components/button-hold/index.js";

	let completed = $state(0);
	const confirmAction = () => completed++;
</script>

<div class="grid grid-cols-2 gap-3">
	<ButtonHold.Root from="top" onComplete={confirmAction}>Fill from top</ButtonHold.Root>
	<ButtonHold.Root from="bottom" onComplete={confirmAction}>Fill from bottom</ButtonHold.Root>
	<ButtonHold.Root from="left" onComplete={confirmAction}>Fill from left</ButtonHold.Root>
	<ButtonHold.Root from="right" onComplete={confirmAction}>Fill from right</ButtonHold.Root>
</div>

<p class="mt-3" aria-live="polite">Completed holds: {completed}</p>
