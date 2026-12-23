# Xvelte

Reusable Svelte 5 components, hooks, attachments, styles, themes and optional Tauri utilities. The 3.x distribution is a package with individually importable component namespaces. The previous 2.x source is available in the archived repository.

## Install

In a SvelteKit application using Tailwind CSS 4 and Vite, install the package and its shared runtime dependencies. The following commands apply once the version is available in the configured registry. For local development, build and install the generated tarball.

```sh
bun add @xurxomf/xvelte mode-watcher
npm install @xurxomf/xvelte mode-watcher
pnpm add @xurxomf/xvelte mode-watcher
```

Svelte, Vite and Tailwind are shared peer dependencies. Add the xvelte Vite plugin alongside the existing SvelteKit and Tailwind plugins:

```ts
import { defineConfig } from "vite";
import { sveltekit } from "@sveltejs/kit/vite";
import tailwindcss from "@tailwindcss/vite";
import { xvelte } from "@xurxomf/xvelte/vite";

export default defineConfig({ plugins: [xvelte(), tailwindcss(), sveltekit()] });
```

Import the CSS from the application root stylesheet and import that stylesheet from the root layout:

```css
@import "tailwindcss";
@import "@xurxomf/xvelte/styles";

:root {
	--font-sans: "Inter Variable", ui-sans-serif, system-ui, sans-serif;
	--primary: oklch(0.65 0.2 240);
}

.dark {
	--primary: oklch(0.75 0.2 240);
}
```

The stylesheet includes Tailwind source discovery for packaged components and hooks, semantic tokens, default rose light/dark colors, font fallbacks and shared utilities. Install and import your chosen fonts separately (for example `@fontsource-variable/inter`) and override `--font-sans`, `--font-serif`, and `--font-mono`. Overrides are ordinary CSS.

```svelte
<script lang="ts">
	import * as Button from "@xurxomf/xvelte/components/button";
</script>

<Button.Root>Save changes</Button.Root>
```

Each component has its own subpath and exports its public parts and types as a namespace. Hooks and attachments use individual subpaths (`@xurxomf/xvelte/hooks/is-size`, `@xurxomf/xvelte/attachments/shortcut`).

## Personalization

### Icons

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

### Themes

Create a manager once in the application root layout. The integrated preset is `default`; applications define additional CSS and metadata.

```svelte
<script lang="ts">
	import { ThemeManager, ThemeWatcher, definePresets, themePresets } from "@xurxomf/xvelte/theme";
	let { children } = $props();
	const presets = definePresets({ ocean: { name: "Ocean", color: "oklch(0.6 0.15 180)" } });
	const theme = new ThemeManager({ presets: [themePresets.default, ...presets] });
</script>

<ThemeWatcher manager={theme} />
{@render children()}
```

Define the preset with `:root[data-theme="ocean"]` and `:root[data-theme="ocean"].dark` in application CSS. `ThemeManager` also supports selecting custom colors, per-mode palettes, JSON import/export and `reset({ mode, token })`. `themeTokens` lists editable tokens and localized metadata. See the [technical theme reference](skills/xvelte/references/styles/theme.md).

### Localization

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
	import * as m from "$lib/paraglide/messages.js";
	import { getLocale } from "$lib/paraglide/runtime.js";
	let { children } = $props();
</script>

<LocalizationProvider locale={getLocale()} messages={m}>
	{@render children()}
</LocalizationProvider>
```

The provider accepts partial message functions. Missing functions fall back to English; the package does not need the application's compiler or generated files. For reactive locale changes, pass a reactive locale value appropriate to the app's localization strategy. For theme metadata, pass `messages` to the theme manager or call `createThemeTokens(messages)`. Use a per-request locale strategy for SSR.

## Application modes

The same package works in SvelteKit applications with these configurations. The development repository includes a consumer fixture with a complete Vite example containing all modes.

| Mode                | Root route options                 | Adapter and output                                                             |
| ------------------- | ---------------------------------- | ------------------------------------------------------------------------------ |
| Web SSR             | `ssr = true`, `prerender = false`  | `@sveltejs/adapter-node` or `@sveltejs/adapter-bun`                            |
| Web SSG             | `ssr = true`, `prerender = true`   | `@sveltejs/adapter-static`                                                     |
| Web SPA             | `ssr = false`, `prerender = false` | adapter-static, fallback `200.html`, root-relative assets                      |
| Web SPA + Tauri SPA | both SPA builds                    | web `build/web/200.html`, native `build/tauri/index.html` with relative assets |
| Tauri Only          | SPA                                | adapter-static, `build/tauri/index.html` with relative assets                  |

For SSR, use a production server and the adapter's start command. For SSG, prerender every route that must be served, and configure the static host to return a 404 for missing routes. For SPA, configure the static host to fall back to `200.html` for navigation and return 404 for missing assets. A Tauri app embeds the static frontend and uses its native runtime at production time.

### Tauri

Native frontend utilities are part of the same package and use optional peer dependencies:

```sh
bun add @tauri-apps/api @tauri-apps/plugin-fs
npm install @tauri-apps/api @tauri-apps/plugin-fs
pnpm add @tauri-apps/api @tauri-apps/plugin-fs
```

```ts
import { File, Directory, IsTauri } from "@xurxomf/xvelte/tauri";
```

Install the necessary native plugins and register the provided Rust command explicitly. Follow [native/tauri/README.md](native/tauri/README.md). To add Tauri to an existing web SPA, add its native configuration and a second static build. Applications moving from SSR or SSG must migrate server-only functionality to a native command or an external backend before distributing an embedded SPA.

## Agent skill

The skill and its technical references ship with the package. Activate a stable reference in an application with:

```sh
bunx --no-install xvelte skill install both
npx --no-install xvelte skill install both
pnpm exec xvelte skill install both
```

Use `codex` or `claude` for one agent directory only. The command creates a reference to the installed skill, so upgrades follow the package version without copying its internal catalog. Existing unrelated skills are preserved. The installed skill entry is `node_modules/@xurxomf/xvelte/skills/xvelte/SKILL.md`.

## Development and migration

```sh
bun install
bun run check
bun run pack
```

Install the tarball in a consumer project to verify the real exports. The test fixture builds all application modes and exercises CSS, localization, theme management and icons. See [the migration notes](MIGRATION.md) for breaking changes.
