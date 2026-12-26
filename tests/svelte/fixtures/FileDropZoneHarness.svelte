<script lang="ts">
	import * as FileDropZone from "../../../src/lib/components/file-drop-zone/index.js";

	let disabled = $state(false);
	let fileCount = $state(0);
	let capturePaste = $state(false);
	let uploaded = $state<string[]>([]);
	let pendingUpload: (() => void) | undefined;

	async function upload(files: File[]) {
		uploaded = [...uploaded, ...files.map(({ name }) => name)];
		await new Promise<void>((resolve) => (pendingUpload = resolve));
	}
</script>

<FileDropZone.Root id="test-files" accept="image/*, .pdf, text/plain" maxFiles={2} {fileCount} {disabled} {capturePaste} onUpload={upload}>
	<FileDropZone.Trigger>Choose attachments</FileDropZone.Trigger>
	<FileDropZone.DragOverlay portalProps={{ disabled: true }}>Drop attachments</FileDropZone.DragOverlay>
</FileDropZone.Root>
<button id="paste-mode" type="button" onclick={() => (capturePaste = !capturePaste)}>Toggle paste capture</button>
<button id="toggle-upload" type="button" onclick={() => (disabled = !disabled)}>Toggle attachments</button>
<button id="add-count" type="button" onclick={() => fileCount++}>Record a saved file</button>
<button id="finish-upload" type="button" onclick={() => pendingUpload?.()}>Complete upload</button>
<output>{uploaded.join(",")}</output>
