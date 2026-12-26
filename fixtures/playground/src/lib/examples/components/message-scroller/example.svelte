<script lang="ts">
	import * as Message from "$xvelte/components/message/index.js";
	import * as MessageScroller from "$xvelte/components/message-scroller/index.js";

	let messages = $state(
		Array.from({ length: 14 }, (_, index) => ({
			id: String(index),
			role: index % 2 === 0 ? "user" : "assistant",
			body: index % 2 === 0 ? `Can you check the status of item ${index / 2 + 1}?` : "The item is ready to review."
		}))
	);

	function addMessage() {
		messages = [...messages, { id: String(messages.length), role: "user", body: "A new message was added." }];
	}
</script>

<button type="button" class="mb-3 rounded-md border px-3 py-1.5" onclick={addMessage}>Add message</button>
<div class="h-80 min-h-0 rounded-lg border">
	<MessageScroller.Provider autoScroll defaultScrollPosition="last-anchor">
		<MessageScroller.Root>
			<MessageScroller.Viewport>
				<MessageScroller.Content class="gap-6 p-4">
					{#each messages as message (message.id)}
						<MessageScroller.Item messageId={message.id} scrollAnchor={message.role === "user"}>
							<Message.Root align={message.role === "user" ? "end" : "start"}>
								<Message.Content><p class="rounded-md bg-muted px-3 py-2">{message.body}</p></Message.Content>
							</Message.Root>
						</MessageScroller.Item>
					{/each}
				</MessageScroller.Content>
			</MessageScroller.Viewport>
			<MessageScroller.Button />
			<MessageScroller.Button direction="start" variant="outline" size="sm">Back to the first message</MessageScroller.Button>
		</MessageScroller.Root>
	</MessageScroller.Provider>
</div>
