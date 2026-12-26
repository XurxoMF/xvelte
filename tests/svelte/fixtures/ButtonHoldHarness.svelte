<script lang="ts">
	import * as ButtonHold from "../../../src/lib/components/button-hold/index.js";

	let show = $state(true);
	let completions = $state(0);
	let touchCancels = $state(0);
</script>

{#if show}
	<ButtonHold.Root id="hold" duration={100} onComplete={() => completions++} ontouchcancel={() => touchCancels++}>Hold to confirm</ButtonHold.Root>
{/if}
<button id="toggle-hold" type="button" onclick={() => (show = !show)}>Toggle hold button</button>
<output data-completions>{completions}</output>
<output data-cancels>{touchCancels}</output>
