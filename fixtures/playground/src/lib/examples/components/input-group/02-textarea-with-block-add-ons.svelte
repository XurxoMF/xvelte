<script lang="ts">
	import * as InputGroup from "$xvelte/components/input-group/index.js";

	const limit = 500;
	let message = $state("");
</script>

<div class="grid max-w-lg gap-1.5">
	<label for="support-message" class="text-sm font-medium">Message</label>

	<InputGroup.Root>
		<InputGroup.Addon align="block-start" class="border-b">
			<InputGroup.Text>Support request</InputGroup.Text>
		</InputGroup.Addon>

		<InputGroup.Textarea id="support-message" name="message" maxlength={limit} bind:value={message} class="min-h-32" />

		<InputGroup.Addon align="block-end" class="border-t">
			<InputGroup.Text>{limit - message.length} characters remaining</InputGroup.Text>
			<InputGroup.Button class="ms-auto" type="button" onclick={() => (message = "")}>Clear</InputGroup.Button>
		</InputGroup.Addon>
	</InputGroup.Root>
</div>
