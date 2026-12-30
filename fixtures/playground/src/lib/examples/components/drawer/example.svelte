<script lang="ts">
	import * as Drawer from "$xvelte/components/drawer/index.js";

	const directions = ["top", "left", "right"] as const;
	let open = $state(false);
	let displayName = $state("Ada Lovelace");
</script>

<Drawer.Root bind:open>
	<Drawer.Trigger class="rounded-lg border px-3 py-2 text-sm">Edit profile</Drawer.Trigger>

	<Drawer.Content>
		<Drawer.Header>
			<Drawer.Title>Edit profile</Drawer.Title>
			<Drawer.Description>Update the name displayed on your public profile.</Drawer.Description>
		</Drawer.Header>

		<label class="grid gap-1 px-4 text-sm">
			Display name
			<input class="rounded-md border px-2 py-1" bind:value={displayName} />
		</label>

		<Drawer.NestedRoot>
			<Drawer.Trigger class="mx-4 mt-2 rounded-md border px-3 py-2">Edit delivery address</Drawer.Trigger>
			<Drawer.Content>
				<Drawer.Header>
					<Drawer.Title>Delivery address</Drawer.Title>
					<Drawer.Description>Choose the address for this delivery.</Drawer.Description>
				</Drawer.Header>
				<Drawer.Footer><Drawer.Close class="rounded-md border px-3 py-2">Done</Drawer.Close></Drawer.Footer>
			</Drawer.Content>
		</Drawer.NestedRoot>

		<Drawer.Footer>
			<Drawer.Close class="rounded-lg border px-3 py-2">Done</Drawer.Close>
		</Drawer.Footer>
	</Drawer.Content>
</Drawer.Root>

<div class="mt-3 flex flex-wrap gap-2">
	{#each directions as direction (direction)}
		<Drawer.Root {direction}>
			<Drawer.Trigger class="rounded-lg border px-3 py-2 text-sm">Open from {direction}</Drawer.Trigger>

			<Drawer.Content>
				<Drawer.Header>
					<Drawer.Title>Drawer from the {direction}</Drawer.Title>
					<Drawer.Description>This drawer opens from the {direction} edge of the screen.</Drawer.Description>
				</Drawer.Header>

				<Drawer.Footer>
					<Drawer.Close class="rounded-lg border px-3 py-2">Done</Drawer.Close>
				</Drawer.Footer>
			</Drawer.Content>
		</Drawer.Root>
	{/each}
</div>
