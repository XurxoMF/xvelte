<script lang="ts">
	import * as Stepper from "../../../src/lib/components/stepper/index.js";

	let step = $state(1);
	let orientation = $state<"horizontal" | "vertical">("horizontal");
	let showFirst = $state(true);
	let showLast = $state(true);
</script>

<Stepper.Root bind:step {orientation}>
	{#if showFirst}
		<Stepper.Item><Stepper.Trigger data-item="first">First</Stepper.Trigger></Stepper.Item>
	{/if}
	<Stepper.Item><Stepper.Trigger data-item="middle" disabled>Middle</Stepper.Trigger></Stepper.Item>
	{#if showLast}
		<Stepper.Item><Stepper.Trigger data-item="last">Last</Stepper.Trigger></Stepper.Item>
	{/if}
	<Stepper.Previous data-action="previous">Previous</Stepper.Previous>
	<Stepper.Next data-action="next">Next</Stepper.Next>
</Stepper.Root>

<output>{step}</output>
<button type="button" data-action="set-last" onclick={() => (step = 3)}>Set last step</button>
<button type="button" data-action="set-vertical" onclick={() => (orientation = "vertical")}>Use vertical layout</button>
<button type="button" data-action="remove-first" onclick={() => (showFirst = false)}>Remove first step</button>
<button type="button" data-action="remove-last" onclick={() => (showLast = false)}>Remove last step</button>
