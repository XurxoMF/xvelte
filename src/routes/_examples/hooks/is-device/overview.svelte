<script lang="ts">
	import { IsSmallMobile, IsMobile, IsTablet, IsLaptop, IsDesktop, IsWideDesktop } from "#lib/hooks/is-device.svelte.ts";

	const devices = [
		{ name: "Small mobile", range: "Below sm", query: new IsSmallMobile() },
		{ name: "Mobile", range: "sm–md", query: new IsMobile() },
		{ name: "Tablet", range: "md–lg", query: new IsTablet() },
		{ name: "Laptop", range: "lg–xl", query: new IsLaptop() },
		{ name: "Desktop", range: "xl–2xl", query: new IsDesktop() },
		{ name: "Wide desktop", range: "2xl and above", query: new IsWideDesktop() }
	];
</script>

<div class="w-full max-w-sm space-y-2">
	{#each devices as device (device.name)}
		<div class="flex items-center justify-between gap-4 rounded-md border p-3" class:bg-muted={device.query.current}>
			<div>
				<p class="font-medium">{device.name}</p>
				<p class="text-sm text-muted-foreground">{device.range}</p>
			</div>
			<span class="text-sm text-muted-foreground">{device.query.current ? "Active" : "Inactive"}</span>
		</div>
	{/each}
</div>
