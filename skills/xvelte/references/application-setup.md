# Configure Xvelte in SvelteKit

## Icons

Tabler is installed with the package. The Vite plugin resolves semantic icon imports to the default catalog. To override them, configure `xvelte({ icons: "./src/lib/icons.ts" })` and add a local catalog:

```ts
export * from "@xurxomf/xvelte/icons";
export { default as CloseIcon } from "@tabler/icons-svelte/icons/circle-x";
export { default as SidebarToggleIcon } from "./custom-sidebar.svelte";
```

An application may use Lucide or another library by installing it and exporting its components using the same semantic names. A replacement catalog can export every name itself. Icon components must accept the relevant SVG attributes, including class and accessible names. Wrap incompatible components to adapt their props.

Generate a complete editable catalog from the installed package:

```sh
bunx --no-install xvelte generate-icons
bunx --no-install xvelte generate-icons --output src/lib/icons.ts
```

The first command creates `icons.ts` in the current directory. Each semantic icon has an explicit Tabler re-export. Change the icon library or individual mapping as needed, and point `xvelte({ icons: ... })` at the generated file.

When importing Tabler icons directly from application code, declare `@tabler/icons-svelte` as an application dependency as well. This keeps direct imports portable across package managers such as pnpm, which isolate transitive dependencies.

## Themes

Create a manager once in the application root layout. `new ThemeManager()` starts with the base Rose theme (`default`) and supports light, dark and system modes. Pass a `presets` list to offer selectable themes. Spread `themePresets` into the list to include the built-in catalog.

```svelte
<script lang="ts">
	import { ThemeManager, ThemeWatcher, definePresets, themePresets } from "@xurxomf/xvelte/theme";
	let { children } = $props();
	const presets = definePresets({ ocean: { name: "Ocean", color: "oklch(0.6 0.15 180)" } });
	const theme = new ThemeManager({ presets: [...themePresets, ...presets] });
</script>

<ThemeWatcher manager={theme} />
{@render children()}
```

Define the preset with `:root[data-theme="ocean"]` and `:root[data-theme="ocean"].dark` in application CSS. `ThemeManager` also supports selecting custom colors, per-mode palettes, JSON import/export and `reset({ mode, token })`. `themeTokens` lists editable tokens and localized metadata. See the [technical theme reference](styles/theme.md).

## Localization

Generate the English message catalog from the installed package version:

```sh
bunx --no-install xvelte generate-locales
bunx --no-install xvelte generate-locales --output messages/xvelte/en.json
```

The default filename is `xvelte-locales.json`. Use its message IDs and values as the basis for application translations. Both generators accept `--output <path>` and retain existing files unless `--force` is provided. They also work with `npx --no-install xvelte` and `pnpm exec xvelte`.

English text works without additional configuration. Import `@xurxomf/xvelte/messages/en.json` as the source catalog for application translations. Preserve the `xvelte_` IDs and message parameters. Compile the application catalog with its own Paraglide integration, then pass message functions and the active locale to `LocalizationProvider`:

```svelte
<script lang="ts">
	import { LocalizationProvider } from "@xurxomf/xvelte/localization";
	import { ThemeManager, ThemeWatcher } from "@xurxomf/xvelte/theme";
	import * as m from "$lib/paraglide/messages.js";
	import { getLocale } from "$lib/paraglide/runtime.js";
	let { children } = $props();
	const theme = new ThemeManager();
</script>

<LocalizationProvider locale={getLocale()} messages={m}>
	<ThemeWatcher manager={theme} />
	{@render children()}
</LocalizationProvider>
```

The provider accepts partial message functions. Missing functions fall back to English. Place `ThemeWatcher` inside the provider to translate built-in preset names and the default token catalog. For reactive locale changes, pass a reactive locale value appropriate to the app's localization strategy. Use a per-request locale strategy for SSR.

## Application modes

The same package works in SvelteKit applications with these configurations.

| Mode    | Root route options                 | Adapter and output                                        |
| ------- | ---------------------------------- | --------------------------------------------------------- |
| Web SSR | `ssr = true`, `prerender = false`  | `@sveltejs/adapter-node` or `@sveltejs/adapter-bun`       |
| Web SSG | `ssr = true`, `prerender = true`   | `@sveltejs/adapter-static`                                |
| Web SPA | `ssr = false`, `prerender = false` | adapter-static, fallback `200.html`, root-relative assets |

For SSR, use a production server and the adapter's start command. For SSG, prerender every route that must be served, and configure the static host to return a 404 for missing routes. For SPA, configure the static host to fall back to `200.html` for navigation and return 404 for missing assets.
