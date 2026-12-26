<script lang="ts">
	import { FileIcon } from "$xvelte/icons.js";

	import * as Attachment from "$xvelte/components/attachment/index.js";
	import * as Spinner from "$xvelte/components/spinner/index.js";
</script>

<Attachment.Root state="uploading" class="w-full">
	<Attachment.Media>
		<Spinner.Root />
	</Attachment.Media>

	<Attachment.Content>
		<Attachment.Title>design-system.zip</Attachment.Title>
		<Attachment.Description>Uploading · 64%</Attachment.Description>
	</Attachment.Content>
</Attachment.Root>

<Attachment.Root state="error" class="w-full">
	<Attachment.Media>
		<FileIcon />
	</Attachment.Media>

	<Attachment.Content>
		<Attachment.Title>financial-model.xlsx</Attachment.Title>
		<Attachment.Description>Upload failed. Try again.</Attachment.Description>
	</Attachment.Content>
</Attachment.Root>
