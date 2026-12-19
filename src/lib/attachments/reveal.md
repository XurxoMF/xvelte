# reveal

Reveals an element as its final bounding box crosses a scroll threshold, and reverses the same tween when scrolling back past that threshold. Use it for cards, sections and decorative entrances.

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
	import { reveal } from "#lib/attachments/reveal.ts";
</script>
```

The file also exports the `RevealOptions` type.

---

## Basic usage

```svelte
<script lang="ts">
	import { reveal } from "#lib/attachments/reveal.ts";
</script>

<article {@attach reveal()}>Latest project</article>
```

---

## Examples

```svelte
{#each projects as project (project.id)}
	<ProjectCard.Root {project} {@attach reveal({ from: { y: 48, scale: 0.8, opacity: 0 }, stagger: 0.08 })} />
{/each}
```

Apply the attachment to each element of a keyed list. The component must forward attachments to its root element. With three aligned columns, the entry delays are 0, 80 and 160 ms in each row. A single column has no stagger delay. The row is calculated from final browser geometry at each staggered threshold crossing, allowing responsive columns and replaced list items. Only attached direct siblings with aligned top edges (within one pixel) participate. Masonry, uneven vertically aligned cards, CSS ordering different from DOM order, and nested wrappers may produce different delays.

Set `staggerExit` to choose how a fully revealed row exits:

```svelte
<article {@attach reveal({ stagger: 0.08, staggerExit: "reverse" })}>Latest project</article>
```

| `staggerExit`    | Exit order in a three-column row         |
| ---------------- | ---------------------------------------- |
| `"simultaneous"` | All three together (default).            |
| `"forward"`      | 1, 2, 3 with delays of 0, 80 and 160 ms. |
| `"reverse"`      | 3, 2, 1 with delays of 0, 80 and 160 ms. |

Exit staggering uses the same interval as entry staggering. The base `delay` applies to entrances. A pending delay is cancelled when scrolling in the opposite direction. In-progress playback reverses immediately from its current progress.

---

## Public API

`reveal(options = {})` returns a Svelte attachment for HTML or SVG elements.

| Option        | Type                                           | Default                 | Behavior                                                     |
| ------------- | ---------------------------------------------- | ----------------------- | ------------------------------------------------------------ |
| `from`        | GSAP properties                                | `{ y: 24, opacity: 0 }` | Initial appearance.                                          |
| `to`          | GSAP properties                                | Authored state          | Explicit ending appearance.                                  |
| `start`       | `string \| number`                             | `"top 85%"`             | ScrollTrigger threshold.                                     |
| `duration`    | `number`                                       | `0.4`                   | Tween duration in seconds.                                   |
| `ease`        | GSAP easing                                    | `"power2.out"`          | Tween easing.                                                |
| `delay`       | `number`                                       | `0`                     | Base entrance delay in seconds.                              |
| `stagger`     | `number`                                       | `0`                     | Delay between revealed siblings in the same row, in seconds. |
| `staggerExit` | `"simultaneous"` \| `"forward"` \| `"reverse"` | `"simultaneous"`        | Order of staggered exits.                                    |

The tween accepts animatable GSAP properties such as `x`, `y`, `left`, `opacity`, `scale`, and `rotation`. Supply `to` for an explicit from/to tween, or omit it to animate to the element's authored state. Supply matching properties in both objects when using explicit endpoints. Timing, playback, and trigger ownership belong to this attachment. Positions use native ScrollTrigger syntax.

The exported function and options type in `reveal.ts` define the API.

---

## Lifecycle and styling

The threshold is parsed from the attached element in its final animation state, including its transforms and surrounding padding. Its current tween progress is restored synchronously before painting. Crossing the same threshold in either direction plays or reverses the tween. Scrolling past the top of the viewport leaves the element visible. Resize and attachment changes refresh the measured position.

The attachment automatically uses the nearest vertically scrollable ancestor or the document viewport. It registers ScrollTrigger only when attached in the browser, so it works with SvelteKit SSR, SSG, CSR, SPA and the Tauri SPA. The shared implementation refreshes positions after a batch of attachment changes and ScrollTrigger handles window resize. For unrelated asynchronous layout changes, call `ScrollTrigger.refresh()` after the layout has settled.

Detaching or changing the attachment expression reverts its own GSAP resources and managed styles. Other attachment instances remain active. No classes, CSS variables, or data attributes are added by xvelte. Avoid competing CSS or GSAP updates to the same animated properties.

---

## Accessibility

With reduced motion, the tween and trigger are omitted and authored styles remain visible. Set authored styles to the accessible resting appearance. Changes to the motion preference reconfigure the attachment automatically.

Keep meaningful content and controls accessible at all scroll positions. Opacity and transforms alone do not remove focusable descendants from the accessibility tree. Avoid hiding interactive controls behind an entrance effect.

---

## Localization

The attachment has no built-in human-readable copy. The app supplies and translates its content.

---

## Dependencies

Copy `reveal.ts`, `reveal.md`, and the shared `internal/scroll-motion.ts` file from `src/lib/attachments`. Install GSAP and Svelte 5 if needed:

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
| `reveal.ts`                 | Attachment function and exported options type.                                                       |
| `internal/scroll-motion.ts` | Shared GSAP registration, scroll-container discovery, refresh scheduling and reduced-motion cleanup. |
| `reveal.md`                 | Usage and installation guide.                                                                        |

The exported declarations in `reveal.ts` define the public API.
