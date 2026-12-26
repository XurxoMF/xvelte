<script lang="ts">
	import * as Menubar from "$xvelte/components/menubar/index.js";

	let showToolbar = $state(true);
	let density = $state("comfortable");
</script>

<Menubar.Root>
	<Menubar.Menu value="view">
		<Menubar.Trigger>View</Menubar.Trigger>
		<Menubar.Content>
			<Menubar.Label>Workspace</Menubar.Label>
			<Menubar.CheckboxItem bind:checked={showToolbar}>Show toolbar</Menubar.CheckboxItem>

			<Menubar.Separator />
			<Menubar.Group>
				<Menubar.GroupHeading>Density</Menubar.GroupHeading>

				<Menubar.RadioGroup bind:value={density}>
					<Menubar.RadioItem value="comfortable">Comfortable</Menubar.RadioItem>
					<Menubar.RadioItem value="compact">Compact</Menubar.RadioItem>
				</Menubar.RadioGroup>
			</Menubar.Group>
		</Menubar.Content>
	</Menubar.Menu>
</Menubar.Root>
