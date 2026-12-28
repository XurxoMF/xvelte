# Theme

ThemeManager manages mode (`light`, `dark`, `system`), color palettes, and shared custom radius and interface scale. ThemeWatcher connects it to Mode Watcher and restores the saved custom theme before hydration. Import the package stylesheet before application overrides.

```svelte
<script lang="ts">
	import { ThemeManager, ThemeWatcher, definePresets, themePresets } from "@xurxomf/xvelte/theme";
	const presets = definePresets({ ocean: { name: "Ocean", color: "oklch(0.6 0.15 180)" } });
	const theme = new ThemeManager({ presets: [themePresets.default, ...presets] });
</script>

<ThemeWatcher manager={theme} />
```

CSS in the application:

```css
@import "tailwindcss";
@import "@xurxomf/xvelte/styles";

:root {
	--primary: oklch(0.65 0.2 240);
}
.dark {
	--primary: oklch(0.75 0.2 240);
}
:root[data-theme="ocean"] {
	--primary: oklch(0.6 0.15 180);
}
:root[data-theme="ocean"].dark {
	--primary: oklch(0.7 0.15 180);
}
```

The only integrated preset is `default`. The application defines the other presets and their CSS. `definePresets` assigns the collection keys as IDs, exposes named entries, and makes the collection iterable. `custom` is reserved for user overrides. Preview swatches are optional.

## API

`ThemeManager` accepts `presets`, `defaultTheme`, `defaultMode`, `tokens`, `storageKey`, `nonce`, and optional translated `messages`. Read `current`, `mode`, `resolvedMode`, `palette`, `customPalettes`, `presets`, `tokens`. Call `setTheme(id)`, `setMode(mode)`, `getPalette(tokens?)`, `setColor(token, color, mode?)`, `setPalette(palette, mode?)`, `reset({ mode?, token? })`, `exportCustomPalettes()`, `importCustomPalettes(jsonOrObject)`.

`themeTokens` is the default list of all 35 semantic color tokens; each has `token`, `name()` and `description()`. `createThemeTokens(messages)` returns translated metadata. Supply message functions or custom token definitions to personalize names and descriptions. The CSS cascade determines the base palette and reset restores the effective application CSS.

Custom overrides persist independently for light and dark. JSON import validates both maps before applying. CSS values are validated by the browser. The theme editor UI is application code; use the composable Color Picker in OKLCH mode if desired.

Read `customSettings` for the shared overrides. Call `setCustomSettings({ radius: 0.6, interfaceScale: 125 })` to apply both values and select Custom. Each field is optional. Radius is a finite nonnegative number in `rem` and interface scale is a percentage from 50 to 200. The manager sets `--radius` and the root `font-size` for the Custom preset, and saves the values across reloads. Pass `undefined` for an individual field to restore its CSS default or call `resetCustomSettings()` to restore both.

`exportCustomPalettes()` includes an optional `settings` object when shared overrides are set. `importCustomPalettes()` replaces the shared overrides when that object is present. Use `settings: {}` to restore both CSS defaults on import. Older files containing only `light` and `dark` keep the current shared settings.
