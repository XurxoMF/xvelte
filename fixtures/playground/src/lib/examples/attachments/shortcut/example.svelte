<script lang="ts">
	import { shortcut } from "$xvelte/attachments/shortcut.js";

	function isOutsideEditableControl(event: KeyboardEvent) {
		const target = event.target;
		return (
			!event.repeat &&
			!(target instanceof HTMLInputElement) &&
			!(target instanceof HTMLTextAreaElement) &&
			!(target instanceof HTMLElement && target.isContentEditable)
		);
	}

	let search = $state<HTMLInputElement>();
</script>

<svelte:window
	{@attach shortcut({
		key: "S",
		action: () => search?.focus(),
		when: isOutsideEditableControl
	})}
/>

<p class="mb-3">Press <kbd>S</kbd> to focus search. Typing in the field does not run the shortcut.</p>
<label class="grid max-w-sm gap-2">
	Search
	<input type="search" bind:this={search} class="rounded-md border px-3 py-2" />
</label>
