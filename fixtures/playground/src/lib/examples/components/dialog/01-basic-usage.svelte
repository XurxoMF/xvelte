<script lang="ts">
	import { rootVariants as buttonVariants } from "$xvelte/components/button/index.js";
	import * as Dialog from "$xvelte/components/dialog/index.js";

	const initialName = "Ada Lovelace";
	let open = $state(false);
	let savedName = $state(initialName);
	let displayName = $state(initialName);

	function saveProfile() {
		savedName = displayName;
		open = false;
	}
</script>

<Dialog.Root bind:open>
	<Dialog.Trigger class={buttonVariants({ variant: "outline" })} onclick={() => (displayName = savedName)}>Edit profile</Dialog.Trigger>

	<Dialog.Content>
		<Dialog.Header>
			<Dialog.Title>Edit profile</Dialog.Title>
			<Dialog.Description>Update the name displayed on your public profile.</Dialog.Description>
		</Dialog.Header>

		<label class="grid gap-1 text-sm">
			Display name
			<input class="rounded-md border px-2 py-1" bind:value={displayName} />
		</label>

		<Dialog.Footer>
			<Dialog.Close class={buttonVariants({ variant: "outline" })}>Cancel</Dialog.Close>
			<button class={buttonVariants()} type="button" onclick={saveProfile}>Save changes</button>
		</Dialog.Footer>
	</Dialog.Content>
</Dialog.Root>
<p class="mt-3 text-sm text-muted-foreground" aria-live="polite">Saved name: {savedName}</p>
