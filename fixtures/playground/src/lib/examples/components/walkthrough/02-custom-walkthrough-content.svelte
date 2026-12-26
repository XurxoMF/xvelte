<script lang="ts">
	import * as Walkthrough from "$xvelte/components/walkthrough/index.js";

	let open = $state(false);
	const steps: Walkthrough.Step[] = [
		{ target: "walkthrough-overview", title: "Overview", description: "See the project status.", position: "bottom" },
		{ target: "walkthrough-export", title: "Export", description: "Save a local copy.", position: "bottom" }
	];
</script>

<div class="flex flex-wrap gap-2">
	<button type="button" class="rounded-md border px-3 py-2" onclick={() => (open = true)}>Start custom tour</button>
	<span id="walkthrough-overview" class="rounded-md bg-muted px-3 py-2">Overview</span>
	<span id="walkthrough-export" class="rounded-md bg-muted px-3 py-2">Export</span>
</div>

<Walkthrough.Root {steps} bind:open>
	{#snippet children(ctx)}
		<div class="w-72 rounded-lg border bg-popover p-4 text-popover-foreground shadow-xl">
			<p class="text-xs">Step {ctx.currentStepIndex + 1} of {steps.length}</p>
			<h2 class="mt-2 font-semibold">{ctx.currentStep?.title}</h2>
			<p class="mt-1 text-sm text-muted-foreground">{ctx.currentStep?.description}</p>
			<div class="mt-4 flex justify-between gap-2">
				<button type="button" class="rounded-md border px-2 py-1" onclick={ctx.close}>Close tour</button>
				{#if ctx.currentStepIndex > 0}
					<button type="button" class="rounded-md border px-2 py-1" onclick={ctx.prev}>Back</button>
				{/if}
				<button type="button" class="rounded-md border px-2 py-1" onclick={ctx.next}>{ctx.isLastStep ? "Finish" : "Next"}</button>
			</div>
		</div>
	{/snippet}
</Walkthrough.Root>
