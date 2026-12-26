<script lang="ts">
	import * as Attachment from "$xvelte/components/attachment/index.js";

	const image = { url: "/samples/pattern.webp", alt: "Color test pattern", name: "pattern.webp", type: "WebP", size: "8 KB" };
</script>

<Attachment.Root orientation="vertical">
	<Attachment.Media variant="image">
		<img src={image.url} alt={image.alt} />
	</Attachment.Media>

	<Attachment.Content>
		<Attachment.Title>{image.name}</Attachment.Title>
		<Attachment.Description>{image.type} · {image.size}</Attachment.Description>
	</Attachment.Content>

	<Attachment.Trigger>
		{#snippet child({ props })}
			<a href={image.url} target="_blank" rel="noreferrer" aria-label={`Open ${image.name}`} {...props}></a>
		{/snippet}
	</Attachment.Trigger>
</Attachment.Root>
