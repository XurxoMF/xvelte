# Theme

ThemeManager manages independent mode (`light`, `dark`, `system`) and color selection. ThemeWatcher connects it to Mode Watcher and restores saved custom colors before hydration. Import the package stylesheet before application overrides.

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

The only integrated preset is `default`; all other presets and their CSS are defined by the application. `definePresets` assigns the collection keys as IDs, exposes named entries, and makes the collection iterable. `custom` is reserved for edited colors. Preview swatches are optional.

## API

`ThemeManager` accepts `presets`, `defaultTheme`, `defaultMode`, `tokens`, `storageKey`, `nonce`, and optional translated `messages`. Read `current`, `mode`, `resolvedMode`, `palette`, `customPalettes`, `presets`, `tokens`. Call `setTheme(id)`, `setMode(mode)`, `getPalette(tokens?)`, `setColor(token, color, mode?)`, `setPalette(palette, mode?)`, `reset({ mode?, token? })`, `exportCustomPalettes()`, `importCustomPalettes(jsonOrObject)`.

`themeTokens` is the default list of all 35 semantic color tokens; each has `token`, `name()` and `description()`. `createThemeTokens(messages)` returns translated metadata. Supply message functions or custom token definitions to personalize names and descriptions. The CSS cascade determines the base palette and reset restores the effective application CSS.

Custom overrides persist independently for light and dark. JSON import validates both maps before applying. CSS values are validated by the browser. The theme editor UI is application code; use the composable Color Picker in OKLCH mode if desired.
