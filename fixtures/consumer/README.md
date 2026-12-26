# Consumer integration fixture

Run `bun run pack` from the repository root before installing this app. The fixture installs `build/xvelte.tgz`. Use `bun install --force` when the archive changes to refresh its integrity hash in the fixture's lockfile.

```sh
bun install --force
bun run check
bun run build:ssg
bun run build:spa
bun run build:ssr-node
bun run build:ssr-bun
```

The `/catalog` route imports every UI component entry point. Its large bundle is intentionally a test of the public exports, not a representative application bundle. The root route exercises localization, theme management, color picker, dialog, button, checkbox and spinner. Set `XVELTE_CUSTOM_ICONS=1` for the partial override catalog or `XVELTE_CUSTOM_ICONS=lucide` for a completely replaced icon catalog; the default is Tabler.

Run the browser smoke test from the package root after building `ssr-bun` with `XVELTE_CUSTOM_ICONS=1`. The test uses an existing Chromium at `CHROME_PATH` or the default system path when available. To install Playwright's headless Chromium and run the test:

```sh
bun run playwright-core install chromium --only-shell
bun run test:browser
```

CI runs the Chromium smoke test in the Bun matrix job. It checks the computed theme colors after importing separate light and dark palettes, reloading the page and resetting a single mode's token.

The `/interactions` route checks keyboard focus restoration, pointer dragging in Sortable, WidgetGrid and Canvas, Carousel movement and scroll position when earlier messages are loaded.

For SSR production, `bun build/ssr-bun/index.js` starts the Bun adapter and `node build/ssr-node/index.js` starts the Node adapter. For static modes use a suitable static host with the required fallback.
