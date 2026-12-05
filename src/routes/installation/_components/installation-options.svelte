<script lang="ts">
	import type { OperatingSystem } from "../_platform-commands";

	import * as ToggleGroup from "#lib/components/ui/toggle-group/index.ts";
	import * as Typography from "#lib/components/ui/typography/index.ts";

	type PackageManager = "bun" | "npm" | "pnpm";
	type ServerRuntime = "bun" | "node";

	type InstallationOptionsProps = {
		packageManager: PackageManager;
		onPackageManagerChange: (value: string) => void;
		operatingSystem: OperatingSystem;
		onOperatingSystemChange: (value: string) => void;
		serverRuntime?: ServerRuntime | undefined;
		onServerRuntimeChange?: ((value: string) => void) | undefined;
	};

	let {
		packageManager,
		onPackageManagerChange,
		operatingSystem,
		onOperatingSystemChange,
		serverRuntime,
		onServerRuntimeChange
	}: InstallationOptionsProps = $props();
</script>

<section class="rounded-2xl border bg-muted/30 p-5 shadow-xs sm:p-6" aria-labelledby="installation-options-title">
	<div class="max-w-2xl">
		<Typography.H2 id="installation-options-title">Customize your installation</Typography.H2>
		<Typography.P class="mt-2 text-muted-foreground">
			{serverRuntime ? "Choose your server runtime, package manager, and operating system." : "Choose your package manager and operating system."} The relevant
			commands and configuration examples below update to match.
		</Typography.P>
	</div>

	<div class="mt-5 space-y-3">
		{#if serverRuntime && onServerRuntimeChange}
			<div class="rounded-xl border bg-background p-4 sm:flex sm:items-center sm:justify-between sm:gap-6">
				<div>
					<h3 class="text-sm font-medium">Production server</h3>
					<p class="mt-1 text-xs text-muted-foreground">Select the runtime used by the SSR adapter.</p>
				</div>
				<ToggleGroup.Root
					type="single"
					value={serverRuntime}
					onValueChange={onServerRuntimeChange}
					variant="outline"
					size="lg"
					class="mt-4 w-full sm:mt-0 sm:w-72 sm:shrink-0"
					aria-label="Choose the production server"
				>
					<ToggleGroup.Item value="bun" class="flex-1">Bun</ToggleGroup.Item>
					<ToggleGroup.Item value="node" class="flex-1">Node</ToggleGroup.Item>
				</ToggleGroup.Root>
			</div>
		{/if}

		<div class="rounded-xl border bg-background p-4 sm:flex sm:items-center sm:justify-between sm:gap-6">
			<div>
				<h3 class="text-sm font-medium">Package manager</h3>
				<p class="mt-1 text-xs text-muted-foreground">Use the commands for the package manager you prefer.</p>
			</div>
			<ToggleGroup.Root
				type="single"
				value={packageManager}
				onValueChange={onPackageManagerChange}
				variant="outline"
				size="lg"
				class="mt-4 w-full sm:mt-0 sm:w-72 sm:shrink-0"
				aria-label="Choose a package manager"
			>
				<ToggleGroup.Item value="bun" class="flex-1">Bun</ToggleGroup.Item>
				<ToggleGroup.Item value="npm" class="flex-1">npm</ToggleGroup.Item>
				<ToggleGroup.Item value="pnpm" class="flex-1">pnpm</ToggleGroup.Item>
			</ToggleGroup.Root>
		</div>

		<div class="rounded-xl border bg-background p-4 sm:flex sm:items-center sm:justify-between sm:gap-6">
			<div>
				<h3 class="text-sm font-medium">Operating system</h3>
				<p class="mt-1 text-xs text-muted-foreground">Match the terminal commands to the shell on your system.</p>
			</div>
			<ToggleGroup.Root
				type="single"
				value={operatingSystem}
				onValueChange={onOperatingSystemChange}
				variant="outline"
				size="lg"
				class="mt-4 w-full sm:mt-0 sm:w-72 sm:shrink-0"
				aria-label="Choose an operating system"
			>
				<ToggleGroup.Item value="windows" class="flex-1">Windows</ToggleGroup.Item>
				<ToggleGroup.Item value="linux" class="flex-1">Linux</ToggleGroup.Item>
				<ToggleGroup.Item value="macos" class="flex-1">macOS</ToggleGroup.Item>
			</ToggleGroup.Root>
		</div>
	</div>
</section>
