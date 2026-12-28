<script lang="ts">
	import { theme } from "../../../theme.js";
</script>

<div class="flex flex-wrap gap-2">
	{#each theme.presets as preset (preset.id)}
		<button
			type="button"
			class="rounded-md border px-3 py-2 aria-pressed:bg-accent"
			aria-pressed={theme.current === preset.id}
			onclick={() => theme.setTheme(preset.id)}
		>
			{typeof preset.name === "function" ? preset.name() : preset.name}
		</button>
	{/each}
	<button type="button" class="rounded-md border px-3 py-2" onclick={() => theme.setColor("primary", "oklch(0.63 0.19 258)")}>
		Customize primary
	</button>
	<button type="button" class="rounded-md border px-3 py-2" onclick={() => theme.reset()}>Reset custom colors</button>
	<button type="button" class="rounded-md border px-3 py-2" onclick={() => theme.setMode("system")}>Use system mode</button>
</div>

<div class="mt-4 flex flex-wrap items-end gap-3">
	<label class="grid gap-1">
		Border radius ({theme.customSettings.radius ?? 0.45} rem)
		<input
			type="range"
			min="0"
			max="1"
			step="0.05"
			value={theme.customSettings.radius ?? 0.45}
			oninput={(event) => theme.setCustomSettings({ radius: event.currentTarget.valueAsNumber })}
		/>
	</label>
	<label class="grid gap-1">
		Interface size ({theme.customSettings.interfaceScale ?? 100}%)
		<input
			type="range"
			min="50"
			max="200"
			value={theme.customSettings.interfaceScale ?? 100}
			oninput={(event) => theme.setCustomSettings({ interfaceScale: event.currentTarget.valueAsNumber })}
		/>
	</label>
	<button type="button" class="rounded-md border px-3 py-2" onclick={() => theme.resetCustomSettings()}>Reset radius and size</button>
</div>

<div class="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
	<div class="rounded-md bg-primary p-4 text-primary-foreground">Primary</div>
	<div class="rounded-md bg-accent p-4 text-accent-foreground">Accent</div>
	<div class="rounded-md bg-muted p-4 text-muted-foreground">Muted</div>
	<div class="rounded-md border bg-background p-4 text-foreground">Background</div>
</div>
