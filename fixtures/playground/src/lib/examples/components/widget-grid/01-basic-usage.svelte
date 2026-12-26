<script lang="ts">
	import * as WidgetGrid from "$xvelte/components/widget-grid/index.js";
</script>

<WidgetGrid.Root columns={6} gap={12}>
	<WidgetGrid.Item id="activity" x={0} y={0} width={3} height={2} class="size-full rounded-xl border bg-card p-4">
		<WidgetGrid.DragHandle class="absolute top-2 right-2" />
		<h2 class="font-medium">Recent activity</h2>
		<p class="text-muted-foreground">No new events.</p>
		<WidgetGrid.ResizeHandle />
	</WidgetGrid.Item>
</WidgetGrid.Root>
