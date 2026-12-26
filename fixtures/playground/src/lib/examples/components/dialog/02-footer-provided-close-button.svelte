<script lang="ts">
	import * as Dialog from "$xvelte/components/dialog/index.js";
</script>

<Dialog.Root>
	<Dialog.Trigger>View keyboard shortcuts</Dialog.Trigger>

	<Dialog.Content showCloseButton={false}>
		<Dialog.Header>
			<Dialog.Title>Keyboard shortcuts</Dialog.Title>
			<Dialog.Description>Commands available in the editor.</Dialog.Description>
		</Dialog.Header>

		<dl class="grid grid-cols-2 gap-2 text-sm">
			<dt>Open command palette</dt>
			<dd><kbd>Ctrl</kbd> + <kbd>K</kbd></dd>
			<dt>Close dialog</dt>
			<dd><kbd>Esc</kbd></dd>
		</dl>

		<Dialog.Footer showCloseButton />
	</Dialog.Content>
</Dialog.Root>
