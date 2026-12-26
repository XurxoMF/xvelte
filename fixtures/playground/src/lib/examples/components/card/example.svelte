<script lang="ts">
	import * as Button from "$xvelte/components/button/index.js";
	import * as Card from "$xvelte/components/card/index.js";

	let email = $state(true);
</script>

<Card.Root class="w-full max-w-md">
	<Card.Header>
		<Card.Title>Notifications</Card.Title>
		<Card.Description>Choose how the workspace contacts you.</Card.Description>
		<Card.Action>
			<Button.Root variant="ghost" size="sm" onclick={() => (email = !email)}>Toggle email</Button.Root>
		</Card.Action>
	</Card.Header>

	<Card.Content>
		<p class="text-sm">Email notifications are {email ? "enabled" : "disabled"}.</p>
	</Card.Content>
	<Card.Footer class="border-t">Changes apply immediately.</Card.Footer>
</Card.Root>
