<script lang="ts">
	import * as Attachment from "$xvelte/components/attachment/index.js";

	const files = ["Plan.pdf", "Cover.webp", "Notes.txt", "Schedule.csv", "Report.pdf"].map((name, id) => ({
		id,
		name,
		type: name.split(".").at(-1)?.toUpperCase(),
		size: `${id + 2} KB`
	}));
</script>

<Attachment.Group role="region" aria-label="Selected files" tabindex={0} class="w-full">
	{#each files as file (file.id)}
		<Attachment.Root class="w-64">
			<Attachment.Content>
				<Attachment.Title>{file.name}</Attachment.Title>
				<Attachment.Description>{file.type} · {file.size}</Attachment.Description>
			</Attachment.Content>
		</Attachment.Root>
	{/each}
</Attachment.Group>
