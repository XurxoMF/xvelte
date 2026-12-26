<script lang="ts">
	import * as Avatar from "$xvelte/components/avatar/index.js";
</script>

<div class="flex items-end gap-4">
	<Avatar.Root size="sm">
		<Avatar.Image src="/samples/pattern.webp" alt="Alex Morgan" />
		<Avatar.Fallback>AM</Avatar.Fallback>
	</Avatar.Root>

	<Avatar.Root>
		<Avatar.Image src="/samples/pattern.webp" alt="Sam Rivera" />
		<Avatar.Fallback>SR</Avatar.Fallback>
		<Avatar.Badge role="img" aria-label="Online" />
	</Avatar.Root>

	<Avatar.Root size="lg">
		<Avatar.Image src="/samples/motion.vtt" alt="Lee Chen" />
		<Avatar.Fallback>LC</Avatar.Fallback>
	</Avatar.Root>
</div>
