# pin

Pins an HTML element during a specified scroll interval using ScrollTrigger, optionally reserving space in the surrounding layout. Use it for supplementary content that should remain in view during part of scrolling.

<!-- xvelte-example: overview -->

## Contents

- [Import](#import)
- [Basic usage](#basic-usage)
- [Examples](#examples)
- [Public API](#public-api)
- [Lifecycle and styling](#lifecycle-and-styling)
- [Accessibility](#accessibility)
- [Localization](#localization)
- [Dependencies](#dependencies)
- [File organization](#file-organization)

---

## Import

```svelte
<script lang="ts">
	import { pin } from "#lib/attachments/pin.ts";
</script>
```

The file also exports the `PinOptions` type.

---

## Basic usage

```svelte
<script lang="ts">
	import { pin } from "#lib/attachments/pin.ts";
</script>

<aside {@attach pin({ end: "+=400" })}>Project summary</aside>
```

---

## Examples

```svelte
<aside {@attach pin({ start: "top 20%", end: "+=240", pinSpacing: false })}>Project summary</aside>
```

Disable pin spacing only when the surrounding layout provides room for the interval. Pinned content can overlap following content. GSAP may insert a spacer and adjust positioning; avoid nesting pins or animating the pinned element's positioning.

---

## Public API

`pin(options)` returns a Svelte attachment for HTML elements.

| Option       | Type               | Default     | Behavior                                                 |
| ------------ | ------------------ | ----------- | -------------------------------------------------------- |
| `start`      | `string \| number` | `"top top"` | Start of pinning.                                        |
| `end`        | `string \| number` | Required    | End of pinning, for example `"+=400"`.                   |
| `pinSpacing` | `boolean`          | `true`      | Reserve extra space in the flow for the pinned interval. |

Positions use native ScrollTrigger syntax, including relative end distances.

The exported function and options type in `pin.ts` define the API.

---

## Lifecycle and styling

ScrollTrigger creates the pin and its spacer where necessary. Detachment reverts the pin and restores the styles and DOM structure it manages.

The attachment automatically uses the nearest vertically scrollable ancestor or the document viewport. It registers ScrollTrigger only when attached in the browser, so it works with SvelteKit SSR, SSG, CSR, SPA and the Tauri SPA. The shared implementation refreshes positions after a batch of attachment changes and ScrollTrigger handles window resize. For unrelated asynchronous layout changes, call `ScrollTrigger.refresh()` after the layout has settled.

Detaching or changing the attachment expression reverts its own GSAP resources and managed styles. Other attachment instances remain active. No classes, CSS variables, or data attributes are added by xvelte. Avoid competing CSS or GSAP updates to the same animated properties.

---

## Accessibility

With reduced motion, the pin and spacer are omitted so the element scrolls naturally with the rest of the content. Changes to the motion preference reconfigure the attachment automatically.

Keep meaningful content and controls accessible at all scroll positions. Ensure that pinned content does not obscure focused controls or trap keyboard users.

---

## Localization

The attachment has no built-in human-readable copy. The app supplies and translates its content.

---

## Dependencies

Copy `pin.ts`, `pin.md`, and the shared `internal/scroll-motion.ts` file from `src/lib/attachments`. Install GSAP and Svelte 5 if needed:

```sh
# Bun
bun add gsap
bun add -D svelte

# npm
npm install gsap
npm install -D svelte

# pnpm
pnpm add gsap
pnpm add -D svelte
```

The shared file uses the GSAP package imports and registers the included ScrollTrigger plugin in the browser. No global stylesheet, theme tokens, icons, utility helpers, other public components, hooks, localization messages, fonts or network services are required.

---

## File organization

| File                        | Responsibility                                                                                       |
| --------------------------- | ---------------------------------------------------------------------------------------------------- |
| `pin.ts`                    | Attachment function and exported options type.                                                       |
| `internal/scroll-motion.ts` | Shared GSAP registration, scroll-container discovery, refresh scheduling and reduced-motion cleanup. |
| `pin.md`                    | Usage and installation guide.                                                                        |

The exported declarations in `pin.ts` define the public API.
