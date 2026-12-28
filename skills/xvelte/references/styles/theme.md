# Theme

ThemeManager manages mode (`light`, `dark`, `system`), color palettes, and shared custom radius and interface scale. ThemeWatcher connects it to Mode Watcher and restores the saved custom theme before hydration. Import the package stylesheet before application overrides.

```svelte
<script lang="ts">
	import { ThemeManager, ThemeWatcher, definePresets, themePresets } from "@xurxomf/xvelte/theme";
	const presets = definePresets({ ocean: { name: "Ocean", color: "oklch(0.6 0.15 180)" } });
	const theme = new ThemeManager({ presets: [...themePresets, ...presets] });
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

`new ThemeManager()` uses the base Rose theme (`default`) with an empty preset list, equivalent to `presets: []`. To offer the full built-in catalog, pass `presets: [...themePresets]`. It contains Rose (`default`), Blue (`blue`), Green (`green`), Red (`red`), Orange (`orange`), Yellow (`yellow`), Teal (`teal`), Violet (`violet`) and Slate (`slate`). You can also pass individual built-in or application presets. `definePresets` assigns the collection keys as IDs, exposes named entries, and makes the collection iterable. `custom` is reserved for user overrides. Preview swatches are optional.

## API

`ThemeManager` accepts `presets`, `defaultTheme`, `defaultMode`, `tokens`, `storageKey` and `nonce`. Read `current`, `mode`, `resolvedMode`, `palette`, `customPalettes`, `presets`, `tokens`. Call `setTheme(id)`, `setMode(mode)`, `getPalette(tokens?)`, `setColor(token, color, mode?)`, `setPalette(palette, mode?)`, `reset({ mode?, token? })`, `exportCustomPalettes()`, `importCustomPalettes(jsonOrObject)`.

Place `ThemeWatcher` under `LocalizationProvider` to localize the built-in names in `manager.presets` and the default metadata in `manager.tokens`. The catalog falls back to English for missing messages or when there is no provider. Custom preset names and token definitions can supply their own functions.

`themeTokens` is the default English list of all 35 semantic color tokens. Each entry has `token`, `name()` and `description()`. For standalone usage, `createThemeTokens(messages)` accepts translated message functions. The CSS cascade determines the base palette and reset restores the effective application CSS.

Custom overrides persist independently for light and dark. JSON import validates both maps before applying. CSS values are validated by the browser. The theme editor UI is application code; use the composable Color Picker in OKLCH mode if desired.

Read `customSettings` for the shared overrides. Call `setCustomSettings({ radius: 0.6, interfaceScale: 125 })` to apply both values and select Custom. Each field is optional. Radius is a finite nonnegative number in `rem` and interface scale is a percentage from 50 to 200. The manager sets `--radius` and the root `font-size` for the Custom preset, and saves the values across reloads. Pass `undefined` for an individual field to restore its CSS default or call `resetCustomSettings()` to restore both.

`exportCustomPalettes()` includes an optional `settings` object when shared overrides are set. `importCustomPalettes()` replaces the shared overrides when that object is present. Use `settings: {}` to restore both CSS defaults on import. Older files containing only `light` and `dark` keep the current shared settings.
