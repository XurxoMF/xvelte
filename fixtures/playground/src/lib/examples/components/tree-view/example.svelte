<script lang="ts">
	import * as TreeView from "$xvelte/components/tree-view/index.js";

	let selected = $state("");
	function openFile(file: string) {
		selected = file;
	}
</script>

<TreeView.Root aria-label="Project files">
	<TreeView.Folder name="src">
		<TreeView.Folder name="components">
			<TreeView.File name="Header.svelte" onclick={() => openFile("src/components/Header.svelte")} />
		</TreeView.Folder>
		<TreeView.File name="app.css" onclick={() => openFile("src/app.css")} />
	</TreeView.Folder>
	<TreeView.File name="package.json" onclick={() => openFile("package.json")} />
</TreeView.Root>

<p class="mt-3" aria-live="polite">Selected file: {selected || "None"}</p>
