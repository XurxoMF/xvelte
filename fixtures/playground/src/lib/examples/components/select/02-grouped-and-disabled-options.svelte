<script lang="ts">
	import * as Select from "$xvelte/components/select/index.js";

	let timezone = $state("");
</script>

<Select.Root type="single" bind:value={timezone}>
	<Select.Trigger class="w-72" aria-label="Time zone">{timezone || "Select a time zone"}</Select.Trigger>
	<Select.Content class="max-h-52">
		<Select.Label>Available time zones</Select.Label>
		<Select.Group>
			<Select.GroupHeading>Europe</Select.GroupHeading>
			<Select.Item value="Europe/Madrid" label="Madrid">Madrid</Select.Item>
			<Select.Item value="Europe/London" label="London">London</Select.Item>
		</Select.Group>

		<Select.Separator />

		<Select.Group>
			<Select.GroupHeading>Americas</Select.GroupHeading>
			<Select.Item value="America/New_York" label="New York">New York</Select.Item>
			<Select.Item value="America/Los_Angeles" label="Los Angeles" disabled>Los Angeles — unavailable</Select.Item>
			{#each ["Toronto", "Chicago", "Denver", "Phoenix", "Vancouver", "Halifax", "Bogota", "Santiago"] as city (city)}
				<Select.Item value={`America/${city}`} label={city}>{city}</Select.Item>
			{/each}
		</Select.Group>
	</Select.Content>
</Select.Root>
