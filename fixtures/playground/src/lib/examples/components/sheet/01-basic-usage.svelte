<script lang="ts">
	import * as Sheet from "$xvelte/components/sheet/index.js";
</script>

<Sheet.Root>
	<Sheet.Trigger>Open profile settings</Sheet.Trigger>

	<Sheet.Content>
		<Sheet.Header>
			<Sheet.Title>Profile settings</Sheet.Title>
			<Sheet.Description>Update how your name appears to other people.</Sheet.Description>
		</Sheet.Header>

		<form id="profile-form" class="space-y-4 px-4">
			<label class="grid gap-2">
				<span>Name</span>
				<input name="name" class="rounded-md border px-3 py-2" />
			</label>
		</form>

		<Sheet.Footer>
			<button type="submit" form="profile-form">Save changes</button>
		</Sheet.Footer>
	</Sheet.Content>
</Sheet.Root>
