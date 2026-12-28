---
name: xvelte
description: Build SvelteKit interfaces with @xurxomf/xvelte. Use for components, hooks, attachments, styles, themes, icons and localization.
---

# Xvelte

## Install

In a SvelteKit app with Tailwind CSS configured, install `@xurxomf/xvelte` and `mode-watcher`. Add `xvelte()` from `@xurxomf/xvelte/vite` alongside the existing Vite plugins. In the app stylesheet, import `tailwindcss` before `@xurxomf/xvelte/styles` and load that stylesheet from the root layout.

## Usage

- Find the relevant unit in the [public API catalog](references/catalog.md). Check its reference and the installed declarations before composing its parts and props.
- Import component namespaces from `@xurxomf/xvelte/components/<slug>`. For example, import `* as Dialog` from `@xurxomf/xvelte/components/dialog` and use `Dialog.Root`, `Dialog.Content` and `Dialog.RootProps`. Import hooks and attachments from their individual public subpaths and `cn` from `@xurxomf/xvelte/utils`.
- Compose documented parts and preserve accessible names, keyboard behavior and bindable refs. Keep app-specific wrappers, assets, translations and theme overrides in the consuming app.
- Follow the [application setup reference](references/application-setup.md) for icons, localization, theming, catalog generators and SvelteKit rendering modes.

## Documentation

Find the full guides at [xvelte.xurxomf.com](https://xvelte.xurxomf.com). Use the installed package's exports and declarations for version-specific API details.
