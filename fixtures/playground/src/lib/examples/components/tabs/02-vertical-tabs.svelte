<script lang="ts">
	import * as Tabs from "$xvelte/components/tabs/index.js";
</script>

<Tabs.Root value="profile" orientation="vertical" class="min-h-48">
	<Tabs.List aria-label="Settings sections">
		<Tabs.Trigger value="profile">Profile</Tabs.Trigger>
		<Tabs.Trigger value="security">Security</Tabs.Trigger>
		<Tabs.Trigger value="billing">Billing</Tabs.Trigger>
	</Tabs.List>

	<Tabs.Content value="profile" class="pl-4">Profile settings.</Tabs.Content>
	<Tabs.Content value="security" class="pl-4">Security settings.</Tabs.Content>
	<Tabs.Content value="billing" class="pl-4">Billing settings.</Tabs.Content>
</Tabs.Root>
