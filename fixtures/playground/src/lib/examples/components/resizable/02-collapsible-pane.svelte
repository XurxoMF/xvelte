<script lang="ts">
	import * as Resizable from "$xvelte/components/resizable/index.js";

	let status = $state("Sidebar expanded");
</script>

<div class="h-72">
	<Resizable.PaneGroup direction="horizontal" class="rounded-lg border">
		<Resizable.Pane
			defaultSize={30}
			minSize={20}
			collapsedSize={5}
			collapsible
			onCollapse={() => (status = "Sidebar collapsed")}
			onExpand={() => (status = "Sidebar expanded")}
		>
			<div class="h-full overflow-auto p-4">Sidebar</div>
		</Resizable.Pane>

		<Resizable.Handle withHandle />

		<Resizable.Pane defaultSize={70} minSize={30}>
			<div class="h-full overflow-auto p-4">Main content</div>
		</Resizable.Pane>
	</Resizable.PaneGroup>
</div>

<p class="mt-2 text-sm" aria-live="polite">{status}</p>
