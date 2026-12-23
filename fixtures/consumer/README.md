# Consumer integration fixture

Run `bun run pack` from the repository root before installing this app. The fixture's package dependency points to `build/xvelte.tgz`, a stable copy of the versioned tarball. Use `bun install --force` when the archive changes to refresh its integrity hash in the fixture's lockfile.

```sh
bun install --force
bun run check
bun run build:ssg
bun run build:spa
bun run build:combined
bun run build:tauri
bun run build:ssr-node
bun run build:ssr-bun
```

The `/catalog` route imports every UI component entry point. Its large bundle is intentionally a test of the public exports, not a representative application bundle. The root route exercises localization, theme management, color picker, dialog, button, checkbox and spinner. Set `XVELTE_CUSTOM_ICONS=1` for the partial override catalog or `XVELTE_CUSTOM_ICONS=lucide` for a completely replaced icon catalog; the default is Tabler. The fixture does not install Tauri JS peers, proving ordinary web consumption can run without them. The native shell uses the supplied Rust permission command, and can be compiled with `cargo check` and `cargo build` in `src-tauri`.

The browser smoke test is run from the package root after building `ssr-bun` with `XVELTE_CUSTOM_ICONS=1`. Set `CHROME_PATH` to an installed Chromium executable if needed:

```sh
bun scripts/browser-smoke.ts
```

For SSR production, `bun build/ssr-bun/index.js` starts the Bun adapter and `node build/ssr-node/index.js` starts the Node adapter. For static modes use a suitable static host with the required fallback.
