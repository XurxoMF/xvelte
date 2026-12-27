<script lang="ts">
	import * as Menubar from "$xvelte/components/menubar/index.js";

	let workspaceParts = $state<string[]>(["toolbar"]);
	let density = $state("comfortable");
</script>

<Menubar.Root>
	<Menubar.Menu value="view">
		<Menubar.Trigger>View</Menubar.Trigger>
		<Menubar.Content>
			<Menubar.CheckboxGroup bind:value={workspaceParts}>
				<Menubar.GroupHeading>Workspace</Menubar.GroupHeading>
				<Menubar.CheckboxItem value="toolbar" closeOnSelect={false}>Show toolbar</Menubar.CheckboxItem>
				<Menubar.CheckboxItem value="status-bar" closeOnSelect={false}>Show status bar</Menubar.CheckboxItem>
			</Menubar.CheckboxGroup>

			<Menubar.Separator />
			<Menubar.RadioGroup bind:value={density}>
				<Menubar.GroupHeading>Density</Menubar.GroupHeading>
				<Menubar.RadioItem value="comfortable">Comfortable</Menubar.RadioItem>
				<Menubar.RadioItem value="compact">Compact</Menubar.RadioItem>
			</Menubar.RadioGroup>
		</Menubar.Content>
	</Menubar.Menu>
</Menubar.Root>
