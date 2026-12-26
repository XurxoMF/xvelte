<script lang="ts">
	import * as Accordion from "$xvelte/components/accordion/index.js";

	let value = $state<string[]>(["notifications"]);
</script>

<Accordion.Root type="multiple" bind:value>
	<Accordion.Item value="notifications">
		<Accordion.Trigger level={2}>Notifications</Accordion.Trigger>
		<Accordion.Content>Email and push notification preferences.</Accordion.Content>
	</Accordion.Item>

	<Accordion.Item value="billing" disabled>
		<Accordion.Trigger level={2}>Billing</Accordion.Trigger>
		<Accordion.Content>Billing is unavailable for this account.</Accordion.Content>
	</Accordion.Item>
</Accordion.Root>
