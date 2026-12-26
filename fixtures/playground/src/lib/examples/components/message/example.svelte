<script lang="ts">
	import * as Avatar from "$xvelte/components/avatar/index.js";
	import * as Message from "$xvelte/components/message/index.js";
</script>

<Message.Group class="max-w-xl">
	<Message.Root>
		<Message.Avatar>
			<Avatar.Root><Avatar.Fallback>AM</Avatar.Fallback></Avatar.Root>
		</Message.Avatar>
		<Message.Header>Alex Morgan</Message.Header>
		<Message.Content>Have you had a chance to review the preview?</Message.Content>
		<Message.Footer><time datetime="10:20">10:20</time></Message.Footer>
	</Message.Root>
	<Message.Root align="end">
		<Message.Header>You</Message.Header>
		<Message.Content>Yes, it looks ready to share.</Message.Content>
		<Message.Footer>Delivered · <time datetime="10:23">10:23</time></Message.Footer>
	</Message.Root>
</Message.Group>
