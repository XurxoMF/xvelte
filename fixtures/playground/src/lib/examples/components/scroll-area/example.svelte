<script lang="ts">
	import * as ScrollArea from "$xvelte/components/scroll-area/index.js";
</script>

<ScrollArea.Root type="always" class="size-64 rounded-lg border">
	<ScrollArea.Viewport class="bg-muted/20">
		<div class="h-[32rem] w-[42rem] p-4">A large two-dimensional canvas.</div>
	</ScrollArea.Viewport>

	<ScrollArea.ScrollbarVertical class="w-3" thumbProps={{ class: "bg-primary" }} />
	<ScrollArea.ScrollbarHorizontal class="h-3" thumbProps={{ class: "bg-primary" }} />
</ScrollArea.Root>
