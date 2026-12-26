<script lang="ts">
	import * as Select from "$xvelte/components/select/index.js";

	let permissions = $state<string[]>([]);
	const summary = $derived(permissions.length ? `${permissions.length} selected` : "Select permissions");
</script>

<Select.Root type="multiple" bind:value={permissions}>
	<Select.Trigger class="w-56" aria-label="Permissions">{summary}</Select.Trigger>
	<Select.Content>
		<Select.Item value="read" label="Read">Read</Select.Item>
		<Select.Item value="comment" label="Comment">Comment</Select.Item>
		<Select.Item value="edit" label="Edit">Edit</Select.Item>
	</Select.Content>
</Select.Root>
