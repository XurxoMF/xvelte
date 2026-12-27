<script lang="ts">
	import * as Button from "$xvelte/components/button/index.js";
	import * as Textarea from "$xvelte/components/textarea/index.js";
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

		<Textarea.Root id="support-message" name="message" maxlength={limit} bind:value={message} class="min-h-32" />

		<InputGroup.Addon align="block-end" class="border-t">
			<InputGroup.Text>{limit - message.length} characters remaining</InputGroup.Text>
			<Button.Root class="ms-auto" type="button" variant="ghost" size="xs" onclick={() => (message = "")}>Clear</Button.Root>
		</InputGroup.Addon>
	</InputGroup.Root>
</div>
