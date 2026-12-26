<script lang="ts">
	import * as Skeleton from "$xvelte/components/skeleton/index.js";
</script>

<div aria-busy="true" aria-label="Loading article" class="space-y-4 rounded-lg border p-4">
	<div aria-hidden="true" class="space-y-3">
		<Skeleton.Root class="aspect-video w-full" />
		<Skeleton.Root class="h-5 w-2/3" />
		<Skeleton.Root class="h-4 w-full" />
		<Skeleton.Root class="h-4 w-5/6" />
	</div>
</div>
