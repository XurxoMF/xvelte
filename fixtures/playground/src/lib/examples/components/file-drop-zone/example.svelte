<script lang="ts">
	import * as FileDropZone from "$xvelte/components/file-drop-zone/index.js";

	let files = $state<File[]>([]);
	let rejections = $state<string[]>([]);

	async function receiveFiles(incoming: File[]) {
		files = [...files, ...incoming];
	}
</script>

<div class="grid gap-3">
	<p class="text-sm text-muted-foreground">Drop up to five images, PDFs or text files, or choose them from your device.</p>
	<FileDropZone.Root
		onUpload={receiveFiles}
		accept="image/*,.pdf,text/plain"
		maxFiles={5}
		fileCount={files.length}
		maxFileSize={5 * FileDropZone.MEGABYTE}
		onFileRejected={({ file, reason }) => (rejections = [...rejections, `${file.name}: ${reason}`])}
	>
		<FileDropZone.Trigger />
		<FileDropZone.DragOverlay />
	</FileDropZone.Root>
	{#if files.length}
		<ul class="list-disc pl-5">
			{#each files as file}
				<li>{file.name} · {FileDropZone.displaySize(file.size)}</li>
			{/each}
		</ul>
	{/if}
	{#if rejections.length}
		<ul class="list-disc pl-5 text-danger">
			{#each rejections as rejection}
				<li>{rejection}</li>
			{/each}
		</ul>
	{/if}
</div>
