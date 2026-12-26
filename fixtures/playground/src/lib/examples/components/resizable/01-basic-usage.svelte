<script lang="ts">
	import * as Resizable from "$xvelte/components/resizable/index.js";
</script>

<div class="h-72">
	<Resizable.PaneGroup direction="horizontal" class="rounded-lg border">
		<Resizable.Pane defaultSize={35} minSize={20}>
			<div class="flex h-full items-center justify-center p-6">Navigation</div>
		</Resizable.Pane>

		<Resizable.Handle withHandle />

		<Resizable.Pane defaultSize={65} minSize={30}>
			<div class="flex h-full items-center justify-center p-6">Workspace</div>
		</Resizable.Pane>
	</Resizable.PaneGroup>
</div>
