<script lang="ts">
	import * as Avatar from "$xvelte/components/avatar/index.js";
	import * as Bubble from "$xvelte/components/bubble/index.js";
	import * as Message from "$xvelte/components/message/index.js";
</script>

<Message.Group class="gap-4">
	<Message.Root>
		<Message.Avatar>
			<Avatar.Root><Avatar.Fallback>AM</Avatar.Fallback></Avatar.Root>
		</Message.Avatar>
		<Message.Content>
			<Message.Header>Alex Morgan</Message.Header>
			<Bubble.Root variant="muted">
				<Bubble.Content>Have you had a chance to review the preview?</Bubble.Content>
			</Bubble.Root>
			<Message.Footer><time datetime="10:20">10:20</time></Message.Footer>
		</Message.Content>
	</Message.Root>
	<Message.Root align="end">
		<Message.Content>
			<Message.Header>You</Message.Header>
			<Bubble.Root>
				<Bubble.Content>Yes, it looks ready to share.</Bubble.Content>
			</Bubble.Root>
			<Message.Footer><span>Delivered</span><span aria-hidden="true">·</span><time datetime="10:23">10:23</time></Message.Footer>
		</Message.Content>
	</Message.Root>
</Message.Group>
