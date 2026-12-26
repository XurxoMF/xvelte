<script lang="ts">
	import { CloseIcon, FileIcon } from "$xvelte/icons.js";

	import * as Attachment from "$xvelte/components/attachment/index.js";

	let attached = $state(true);
</script>

{#if attached}
	<Attachment.Root>
		<Attachment.Media>
			<FileIcon />
		</Attachment.Media>

		<Attachment.Content>
			<Attachment.Title>sales-dashboard.pdf</Attachment.Title>
			<Attachment.Description>PDF · 2.4 MB</Attachment.Description>
		</Attachment.Content>

		<Attachment.Actions>
			<Attachment.Action aria-label="Remove sales-dashboard.pdf" onclick={() => (attached = false)}>
				<CloseIcon />
			</Attachment.Action>
		</Attachment.Actions>
	</Attachment.Root>
{:else}
	<button type="button" class="rounded-md border px-3 py-2" onclick={() => (attached = true)}>Restore attachment</button>
{/if}
