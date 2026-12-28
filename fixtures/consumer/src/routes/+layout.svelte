<script lang="ts">
	import "./layout.css";
	import { LocalizationProvider } from "@xurxomf/xvelte/localization";
	import { ThemeManager, ThemeWatcher, definePresets, themePresets } from "@xurxomf/xvelte/theme";
	let { children } = $props();
	const customPresets = definePresets({ ocean: { name: "Ocean", color: "oklch(0.6 0.15 180)" } });
	const manager = new ThemeManager({ presets: [...themePresets, ...customPresets] });
	let paletteJson = $state("");
	let locale = $state("gl");
	const messages = $derived(
		locale === "gl"
			? {
					xvelte_lucky_cedar_load: () => "Cargando",
					xvelte_breezy_fox_dawn: () => "Azul",
					xvelte_harbor_bison_spark: () => "Primaria"
				}
			: {}
	);
</script>

<LocalizationProvider {locale} {messages}>
	<ThemeWatcher {manager} />
	<div class="flex flex-wrap gap-2 p-2">
		<button type="button" onclick={() => manager.setMode("light")}>Light mode</button>
		<button type="button" onclick={() => manager.setMode("dark")}>Dark mode</button>
		<button type="button" onclick={() => manager.setTheme("ocean")}>Ocean preset</button>
		<button type="button" onclick={() => manager.setTheme("default")}>Default preset</button>
		<label>
			Theme preset
			<select value={manager.current} onchange={(event) => manager.setTheme(event.currentTarget.value)}>
				{#each manager.presets as preset (preset.id)}
					<option value={preset.id}>{typeof preset.name === "function" ? preset.name() : preset.name}</option>
				{/each}
				<option value="custom">Custom</option>
			</select>
		</label>
		<span data-primary-token>{manager.tokens.find(({ token }) => token === "primary")?.name()}</span>
		<button type="button" onclick={() => manager.setColor("primary", "oklch(0.5 0.1 30)", "light")}>Custom palette</button>
		<button type="button" onclick={() => manager.reset({ mode: "light", token: "primary" })}>Reset primary</button>
		<label>Palette JSON <textarea bind:value={paletteJson}></textarea></label>
		<button type="button" onclick={() => manager.importCustomPalettes(paletteJson)}>Import palette</button>
		<label>
			Border radius
			<input
				type="range"
				min="0"
				max="1"
				step="0.05"
				value={manager.customSettings.radius ?? 0.45}
				oninput={(event) => manager.setCustomSettings({ radius: event.currentTarget.valueAsNumber })}
			/>
		</label>
		<label>
			Interface size
			<input
				type="range"
				min="50"
				max="200"
				value={manager.customSettings.interfaceScale ?? 100}
				oninput={(event) => manager.setCustomSettings({ interfaceScale: event.currentTarget.valueAsNumber })}
			/>
		</label>
		<button type="button" onclick={() => manager.resetCustomSettings()}>Reset radius and size</button>
		<button type="button" onclick={() => (locale = locale === "gl" ? "en" : "gl")}>Toggle locale</button>
	</div>
	{@render children()}
</LocalizationProvider>
