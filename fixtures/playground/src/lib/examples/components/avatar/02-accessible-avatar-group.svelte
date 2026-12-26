<script lang="ts">
	import * as Avatar from "$xvelte/components/avatar/index.js";
</script>

<Avatar.Group role="list" aria-label="Project members">
	<Avatar.Root role="listitem" aria-label="Ada Lovelace">
		<Avatar.Image src="/samples/pattern.webp" alt="" />
		<Avatar.Fallback>AL</Avatar.Fallback>
	</Avatar.Root>

	<Avatar.Root role="listitem" aria-label="Grace Hopper">
		<Avatar.Image src="/samples/pattern.webp" alt="" />
		<Avatar.Fallback>GH</Avatar.Fallback>
	</Avatar.Root>

	<Avatar.GroupCount role="listitem" aria-label="3 more project members">+3</Avatar.GroupCount>
</Avatar.Group>
