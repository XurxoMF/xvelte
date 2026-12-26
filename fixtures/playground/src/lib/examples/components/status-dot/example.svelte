<script lang="ts">
	import * as StatusDot from "$xvelte/components/status-dot/index.js";
</script>

<div class="flex items-center gap-4">
	<StatusDot.Root variant="default" size="sm" aria-label="Default" />
	<StatusDot.Root variant="success" size="md" aria-label="Successful" />
	<StatusDot.Root variant="warning" size="lg" aria-label="Warning" />
	<StatusDot.Root variant="error" aria-label="Error" />
	<StatusDot.Root variant="info" aria-label="Information" />
	<StatusDot.Root variant="muted" aria-label="Unavailable" />
</div>
