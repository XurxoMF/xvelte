# xvelte Playground

Run `bun install` once from the repository root, then run `bun dev`. Open the URL printed by Vite, usually <http://localhost:5173>. Examples load directly from `src/lib` and update when you save. Use **Reset examples** to remount the examples on the current page. Browser storage persists across remounts.

Add an example at `src/lib/examples/<category>/<slug>/<example>.svelte` inside this fixture. The catalog creates a page for each category and slug. It sorts examples by filename, so use a prefix like `01-` when the order matters.

The [consumer fixture](../consumer/README.md) installs and verifies the packed package.

The media examples use a generated test tone and a moving color pattern stored in `static/samples`.
