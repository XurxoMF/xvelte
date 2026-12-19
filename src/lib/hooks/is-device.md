# IsDevice

Six reactive media-query classes for the default Tailwind CSS viewport ranges, from small mobile to wide desktop. Use them when application behavior or component composition changes with viewport width. Prefer CSS media or container queries for presentation changes.

<!-- xvelte-example: overview -->

## Contents

- [Installation](#installation)
- [Import](#import)
- [Basic usage](#basic-usage)
- [Examples](#examples)
- [Public API](#public-api)
- [Reactivity and lifecycle](#reactivity-and-lifecycle)
- [Accessibility and localization](#accessibility-and-localization)
- [Dependencies](#dependencies)
- [Credits](#credits)
- [File organization](#file-organization)

---

## Installation

Copy `is-device.svelte.ts` and install Svelte 5.7 or newer if needed.

```sh
# Bun
bun add -D svelte

# npm
npm install -D svelte

# pnpm
pnpm add -D svelte
```

---

## Import

```ts
import { IsSmallMobile, IsMobile, IsTablet, IsLaptop, IsDesktop, IsWideDesktop } from "#lib/hooks/is-device.svelte.ts";
```

The file exports these six classes, each extending Svelte's `MediaQuery`.

---

## Basic usage

```svelte
<script lang="ts">
	import { IsTablet } from "#lib/hooks/is-device.svelte.ts";

	const tablet = new IsTablet();
</script>

<p>Tablet layout active: {tablet.current ? "Yes" : "No"}</p>
```

---

## Examples

### Match both mobile ranges

```svelte
<script lang="ts">
	import { IsSmallMobile, IsMobile } from "#lib/hooks/is-device.svelte.ts";

	const smallMobile = new IsSmallMobile();
	const mobile = new IsMobile();
	const compact = $derived(smallMobile.current || mobile.current);
</script>

<p>Navigation mode: {compact ? "Compact" : "Expanded"}</p>
```

This covers all widths below `md`, including both mobile ranges. If migrating from the former `is-mobile.svelte.ts` hook, use this combination to preserve its default mobile range. For a custom breakpoint, instantiate Svelte's `MediaQuery` directly.

---

## Public API

Each class has a parameterless constructor and inherits the reactive, read-only `current: boolean` property.

| Class           | Media query                | Tailwind range | Pixels at 16px |
| --------------- | -------------------------- | -------------- | -------------- |
| `IsSmallMobile` | `(width < 40rem)`          | `max-sm`       | < 640          |
| `IsMobile`      | `(40rem <= width < 48rem)` | `sm:max-md`    | 640–<768       |
| `IsTablet`      | `(48rem <= width < 64rem)` | `md:max-lg`    | 768–<1024      |
| `IsLaptop`      | `(64rem <= width < 80rem)` | `lg:max-xl`    | 1024–<1280     |
| `IsDesktop`     | `(80rem <= width < 96rem)` | `xl:max-2xl`   | 1280–<1536     |
| `IsWideDesktop` | `(width >= 96rem)`         | `2xl`          | ≥ 1536         |

The lower bounds are inclusive and the upper bounds are exclusive, so the ranges cover every viewport width without overlaps or gaps. They use the default Tailwind breakpoints in `rem`. If your project customizes its Tailwind breakpoints, update the corresponding media queries to match.

---

## Reactivity and lifecycle

Read `current` in markup, `$derived`, or `$effect` to subscribe to changes. Svelte manages the underlying `matchMedia` listener and its cleanup.

During server-side rendering the viewport width is unknown, so all six queries return `false`. The matching range updates in the browser during hydration. Ensure your responsive branches tolerate that transition.

---

## Accessibility and localization

The hooks render no content and contain no built-in copy. Viewport width describes available layout space and cannot determine the physical device or input method. Preserve access to actions, information, accessible names, and focus across responsive branches.

---

## Dependencies

The hooks require only Svelte 5.7 or newer and its public `MediaQuery` API from `svelte/reactivity`. See the installation commands above. Tailwind CSS is optional at runtime. The file requires no global styles, tokens, icons, shared utilities, other components, hooks, attachments, or localization configuration.

---

## Credits

The original mobile hook was adapted from the responsive helper used by [shadcn-svelte's Sidebar](https://www.shadcn-svelte.com/docs/components/sidebar). The six viewport ranges are defined by xvelte using Tailwind's default breakpoints.

---

## File organization

| File                  | Responsibility                                  |
| --------------------- | ----------------------------------------------- |
| `is-device.svelte.ts` | Six reactive viewport-query classes.            |
| `is-device.md`        | Installation, usage, API, and dependency guide. |

`is-device.svelte.ts` and its exported declarations are the source of truth for the public API.
