---
name: xvelte
description: Build SvelteKit interfaces using the installed xvelte npm package. Use for components, hooks, attachments, styles, theme management, icons, localization, and Tauri utilities.
---

# Xvelte

Use the installed package's public API. The application owns its routes, data, assets, translations, custom icons, themes and wrappers. Only change the xvelte package or this skill when the user explicitly requests library maintenance. Never edit installed library files in node_modules or add application-specific icons or messages to the skill.

## Discover and use

1. Consult [the catalog](references/catalog.md), then read the selected technical reference.
2. Verify the import and public types against the installed package version. The exported declarations are authoritative.
3. Import component namespaces from `@xurxomf/xvelte/components/<slug>`, for example `import * as Dialog from "@xurxomf/xvelte/components/dialog"`. Use `Dialog.Root`, `Dialog.Content` and `Dialog.RootProps`.
4. Import hooks and attachments from their individual public subpaths. Use `cn` from `@xurxomf/xvelte/utils`. Native utilities live in `@xurxomf/xvelte/tauri`.
5. Compose documented parts, preserve semantic roles, accessible names and keyboard behavior. Use Svelte 5 runes, snippets, bindable `ref`, and semantic CSS tokens.

## Application configuration

- Add `xvelte()` from `@xurxomf/xvelte/vite` to Vite plugins. For application icon overrides, use `xvelte({ icons: "./src/lib/icons.ts" })`. Reexport `@xurxomf/xvelte/icons` from that file and explicitly replace the desired semantic names. The installed package uses Tabler defaults. Application code may add its own exports in its own file.
- Import `tailwindcss` and then `@xurxomf/xvelte/styles` from the application CSS. Override semantic tokens in `:root` and `.dark` and typography with `--font-sans`, `--font-serif`, `--font-mono`. Register additional themes with `definePresets` and application CSS selectors.
- Mount `ThemeWatcher` with an application-created `ThemeManager` when the application needs mode and theme management. Use a single root watcher.
- `LocalizationProvider` accepts the active `locale` and a partial `messages` object. Pass application Paraglide message functions when available. English defaults work without a provider. The catalog is exported as `@xurxomf/xvelte/messages/en.json`; preserve `xvelte_` IDs for xvelte messages.
- Use `bunx --no-install xvelte generate-locales` to extract `xvelte-locales.json` with the installed version's English messages. Use `bunx --no-install xvelte generate-icons` to create `icons.ts` containing every semantic icon mapping with an explicit re-export. `--output <path>` sets the destination. Existing files are retained unless `--force` is supplied; preserve application customizations when regenerating catalogs.
- Tauri frontend APIs require the optional Tauri JS peers and a matching native configuration. Follow the Tauri references and package README. Keep app-specific Rust commands and capabilities with the app.

The reference files are intended for agents. They describe the public API and behavior. Consult installed declarations when examples or guidance are incomplete.
