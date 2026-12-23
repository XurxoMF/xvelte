# Migration from xvelte 2.x

- Install the npm package and configure the Vite icon plugin and global CSS. Change `#lib/components/ui/<slug>` or `$lib/components/ui/<slug>` imports to `@xurxomf/xvelte/components/<slug>`. Component namespace imports remain the supported pattern.
- Move application-owned wrappers, icons, CSS, fonts, presets and translation files into the app. Preserve the `xvelte_` message IDs and parameters. Use the localization provider for the package's messages.
- Rename shape-based icon aliases according to their function. For example `ChevronDownIcon` becomes `DropdownIndicatorIcon`, `AccordionExpandIndicatorIcon`, `SelectScrollDownIcon` or `ScrollToLatestIcon` depending on its role. `ChevronRightIcon` can become `SubmenuIndicatorIcon`, `BreadcrumbSeparatorIcon`, or a component-specific next icon; `SidebarIcon` becomes `SidebarToggleIcon`. See the current icon catalog.
- Additional built-in presets are supplied by the application in 3.x. Copy the desired preset's CSS from the previous release, preserve its ID, and register it with `definePresets`. Existing custom palettes keep their storage key and can be exported/imported.
- Replace the old standalone `ColorPicker.Root` with a root containing the desired `Saturation`, `Hue`, `Alpha`, `Preview`, `Format`, `Input` and `AlphaInput` parts. See the color picker reference.
- Tauri frontend imports move to `@xurxomf/xvelte/tauri`. Keep native code and capabilities in the app, following the provided native template.
- Install the package skill reference explicitly. The installed package version supplies the technical documentation.

## Migration validation

The initial package migration was validated locally against a packed tarball. All 91 component entry points were imported by the consumer catalog, including SSR and SSG with the complete Lucide override. The Bun consumer built Web SSR (Bun and Node adapter outputs), Web SSG, Web SPA, Web SPA + Tauri SPA, and Tauri Only. Windows Rust `cargo check` and `cargo build` succeeded. The Chrome smoke test checked SSR hydration, partial icon overrides, translated text and fallback, CSS font and color overrides, changing modes and presets, custom color persistence and reset, dialog behavior, and the composed Color Picker. The skill activation command generated working references for Codex and Claude.

The local environment uses Bun. The Node adapter was built, while the actual Node runtime and npm/pnpm installation matrix are covered by the new CI workflow and must still run there. Native execution and filesystem authorization on each target platform, the full component interaction suite, and publication are pending. Svelte Check reports inherited deprecation warnings for legacy action and `{@const}` usage in a small set of existing components. The Button API stays as in 2.x until its specific proposed change is defined. The separately hosted documentation website is the next project.
