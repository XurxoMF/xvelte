<script lang="ts">
	import * as Stepper from "$xvelte/components/stepper/index.js";

	let step = $state(0);
	const importSteps = [
		{ id: "upload", title: "Upload", description: "Select a file" },
		{ id: "review", title: "Review", description: "Check the imported rows" },
		{ id: "save", title: "Save", description: "Confirm the import" }
	];
</script>

<Stepper.Root bind:step orientation="vertical">
	<Stepper.Nav aria-label="Import progress">
		{#each importSteps as item, index (item.id)}
			<Stepper.Item id={item.id} class="min-h-20">
				<Stepper.Trigger>
					<Stepper.Indicator>{index + 1}</Stepper.Indicator>
					<div>
						<Stepper.Title>{item.title}</Stepper.Title>
						<Stepper.Description>{item.description}</Stepper.Description>
					</div>
				</Stepper.Trigger>
				<Stepper.Separator aria-hidden="true" />
			</Stepper.Item>
		{/each}
	</Stepper.Nav>
</Stepper.Root>
