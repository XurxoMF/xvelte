# Xvelte

UI components, hooks, attachments, styles and themes for SvelteKit applications.

## Install

In a SvelteKit app with Tailwind CSS configured, install the package and its mode-watcher peer dependency. Use the command for your package manager.

```sh
bun add @xurxomf/xvelte mode-watcher
npm install @xurxomf/xvelte mode-watcher
pnpm add @xurxomf/xvelte mode-watcher
```

Add the Xvelte plugin alongside the existing Tailwind and SvelteKit plugins in `vite.config.ts`.

```ts
import { defineConfig } from "vite";
import { sveltekit } from "@sveltejs/kit/vite";
import tailwindcss from "@tailwindcss/vite";
import { xvelte } from "@xurxomf/xvelte/vite";

export default defineConfig({ plugins: [xvelte(), tailwindcss(), sveltekit()] });
```

Import the Xvelte styles after Tailwind in the app stylesheet, then import that stylesheet from the root layout.

```css
@import "tailwindcss";
@import "@xurxomf/xvelte/styles";
```

## Usage

Import each component as a namespace from its own public subpath.

```svelte
<script lang="ts">
	import * as Button from "@xurxomf/xvelte/components/button";
</script>

<Button.Root>Save changes</Button.Root>
```

## Agent skill

From the app directory, activate the bundled skill using your package manager.

```sh
bunx --no-install xvelte skill install both
npx --no-install xvelte skill install both
pnpm exec xvelte skill install both
```

Use `codex` or `claude` to install for one agent. The reference follows the version installed in the app.

## Documentation

Find the full guides for components, themes, icons and localization at [xvelte.xurxomf.com](https://xvelte.xurxomf.com).

## Contributing

See the [contribution guide](https://github.com/XurxoMF/xvelte/blob/main/CONTRIBUTING.md) for local setup, tests and packaging.
