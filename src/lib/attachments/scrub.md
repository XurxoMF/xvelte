# scrub

Links a single linear GSAP tween to scroll progress between two positions, with optional smoothing. Use it for decorative effects that advance and reverse with scrolling.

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
	import { scrub } from "#lib/attachments/scrub.ts";
</script>
```

The file also exports the `ScrubOptions` type.

---

## Basic usage

```svelte
<script lang="ts">
	import { scrub } from "#lib/attachments/scrub.ts";
</script>

<article {@attach scrub()}>Latest project</article>
```

---

## Examples

```svelte
<div {@attach scrub({ from: { scale: 0.6 }, to: { scale: 1 }, start: "top bottom", end: "top center", smooth: 0.3 })}>Project details</div>
```

Use a separate application-local GSAP timeline when a sequence needs multiple tweens. The coordinated release example preserves its independent timeline, selector scope and cleanup.

<!-- xvelte-example: custom-timeline -->

---

## Public API

`scrub(options = {})` returns a Svelte attachment for HTML or SVG elements.

| Option   | Type               | Default                   | Behavior                                                                 |
| -------- | ------------------ | ------------------------- | ------------------------------------------------------------------------ |
| `from`   | GSAP properties    | `{ y: 24, opacity: 0.5 }` | Initial appearance.                                                      |
| `to`     | GSAP properties    | Authored state            | Explicit ending appearance.                                              |
| `start`  | `string \| number` | `"top bottom"`            | Start of the range.                                                      |
| `end`    | `string \| number` | `"top center"`            | End of the range.                                                        |
| `smooth` | `number`           | `0`                       | Catch-up duration in seconds; zero follows the scroll position directly. |

The tween accepts animatable GSAP properties such as `x`, `y`, `left`, `opacity`, `scale`, and `rotation`. Supply `to` for an explicit from/to tween, or omit it to animate to the element's authored state. Supply matching properties in both objects when using explicit endpoints. Timing, playback, and trigger ownership belong to this attachment. Positions use native ScrollTrigger syntax.

The exported function and options type in `scrub.ts` define the API.

---

## Lifecycle and styling

The tween maps the native ScrollTrigger range to progress from zero to one. ScrollTrigger measures the attached element using its normal positioning rules. Avoid changing its geometry enough to interfere with measuring the range; use an application-local GSAP implementation for more complex sequences.

The attachment automatically uses the nearest vertically scrollable ancestor or the document viewport. It registers ScrollTrigger only when attached in the browser, so it works with SvelteKit SSR, SSG, CSR, SPA and the Tauri SPA. The shared implementation refreshes positions after a batch of attachment changes and ScrollTrigger handles window resize. For unrelated asynchronous layout changes, call `ScrollTrigger.refresh()` after the layout has settled.

Detaching or changing the attachment expression reverts its own GSAP resources and managed styles. Other attachment instances remain active. No classes, CSS variables, or data attributes are added by xvelte. Avoid competing CSS or GSAP updates to the same animated properties.

---

## Accessibility

With reduced motion, the tween and trigger are omitted. The authored appearance remains visible and usable. Changes to the motion preference reconfigure the attachment automatically.

Keep meaningful content and controls accessible at all scroll positions. Opacity and transforms alone do not remove focusable descendants from the accessibility tree. Avoid hiding interactive controls behind an entrance effect.

---

## Localization

The attachment has no built-in human-readable copy. The app supplies and translates its content.

---

## Dependencies

Copy `scrub.ts`, `scrub.md`, and the shared `internal/scroll-motion.ts` file from `src/lib/attachments`. Install GSAP and Svelte 5 if needed:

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
| `scrub.ts`                  | Attachment function and exported options type.                                                       |
| `internal/scroll-motion.ts` | Shared GSAP registration, scroll-container discovery, refresh scheduling and reduced-motion cleanup. |
| `scrub.md`                  | Usage and installation guide.                                                                        |

The exported declarations in `scrub.ts` define the public API.
