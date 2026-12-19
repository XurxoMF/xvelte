# IsSize

Reactive media-query classes for Tailwind CSS viewport sizes, from `xs` through `2xl`, with inclusive smaller and greater range helpers. Use them when application behavior or component composition changes with available viewport width. Prefer CSS media or container queries for presentation changes.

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

Copy `is-size.svelte.ts` and install Svelte 5.7 or newer and Tailwind CSS 4 if needed. Follow the [Dependencies](#dependencies) section to expose the configured breakpoints in your global stylesheet.

```sh
# Bun
bun add -D svelte tailwindcss

# npm
npm install -D svelte tailwindcss

# pnpm
pnpm add -D svelte tailwindcss
```

---

## Import

```ts
import { IsXs, IsSm, IsMd, IsLg, IsXl, Is2xl, IsSmaller, IsGreater } from "#lib/hooks/is-size.svelte.ts";
```

The file exports these eight classes, each extending Svelte's `MediaQuery`, and the types `SizeClass` and `SizeBreakpoint`.

---

## Basic usage

```svelte
<script lang="ts">
	import { IsMd } from "#lib/hooks/is-size.svelte.ts";

	const medium = new IsMd();
</script>

<p>Medium layout active: {medium.current ? "Yes" : "No"}</p>
```

---

## Examples

### Match compact viewports

```svelte
<script lang="ts">
	import { IsSm, IsSmaller } from "#lib/hooks/is-size.svelte.ts";

	const compact = new IsSmaller(IsSm);
</script>

<p>Navigation mode: {compact.current ? "Compact" : "Expanded"}</p>
```

This covers all widths below `md`, including the `xs` and `sm` ranges.

### Match medium and larger viewports

```svelte
<script lang="ts">
	import { IsMd, IsGreater } from "#lib/hooks/is-size.svelte.ts";

	const expanded = new IsGreater(IsMd);
</script>

<p>Layout: {expanded.current ? "Expanded" : "Compact"}</p>
```

This covers widths at or above `md`, including the entire `md` range. For a custom breakpoint outside these named ranges, instantiate Svelte's `MediaQuery` directly.

---

## Public API

All eight classes inherit the reactive, read-only `current: boolean` property. The six size classes have parameterless constructors and static, read-only `min` and `max` breakpoint names. `undefined` represents an open bound. `SizeBreakpoint` is the union of Tailwind's five default breakpoint names. `SizeClass` describes a parameterless media-query constructor with these static bounds.

| Class   | Media query                | Tailwind range | Pixels at 16px |
| ------- | -------------------------- | -------------- | -------------- |
| `IsXs`  | `(width < 40rem)`          | `max-sm`       | < 640          |
| `IsSm`  | `(40rem <= width < 48rem)` | `sm:max-md`    | 640–<768       |
| `IsMd`  | `(48rem <= width < 64rem)` | `md:max-lg`    | 768–<1024      |
| `IsLg`  | `(64rem <= width < 80rem)` | `lg:max-xl`    | 1024–<1280     |
| `IsXl`  | `(80rem <= width < 96rem)` | `xl:max-2xl`   | 1280–<1536     |
| `Is2xl` | `(width >= 96rem)`         | `2xl`          | ≥ 1536         |

The table shows Tailwind's default values. The lower bounds are inclusive and the upper bounds are exclusive, so the six ranges cover every viewport width without overlaps or gaps. The hooks read the configured CSS breakpoint values and retain their units. `IsXs` covers the range below Tailwind's first breakpoint, `sm`. To match a mobile-first Tailwind variant such as `md:`, use `IsGreater(IsMd)`.

| Class       | Constructor                      | Behavior                                                                              |
| ----------- | -------------------------------- | ------------------------------------------------------------------------------------- |
| `IsSmaller` | `new IsSmaller(size: SizeClass)` | Matches the entire size range and all smaller ranges. Uses its exclusive upper bound. |
| `IsGreater` | `new IsGreater(size: SizeClass)` | Matches the entire size range and all greater ranges. Uses its inclusive lower bound. |

Pass the size class itself, such as `IsMd`, without instantiating it. `new IsSmaller(IsMd)` matches widths below `lg`, and `new IsGreater(IsMd)` matches widths at or above `md`. `new IsSmaller(Is2xl)` and `new IsGreater(IsXs)` match every viewport width in the browser.

---

## Reactivity and lifecycle

Read `current` in markup, `$derived`, or `$effect` to subscribe to changes. Svelte manages the underlying `matchMedia` listener and its cleanup.

During server-side rendering the viewport width is unknown, so all eight queries return `false`. The matching range updates in the browser during hydration. Ensure your responsive branches tolerate that transition. Breakpoint values are read when a hook instance is created. Changes to the Tailwind theme configuration take effect when the app reloads.

---

## Accessibility and localization

The hooks render no content and contain no built-in copy. Viewport width describes available layout space and cannot determine the physical device or input method. Preserve access to actions, information, accessible names, and focus across responsive branches.

---

## Dependencies

The hooks require Svelte 5.7 or newer and its public `MediaQuery` API from `svelte/reactivity`, plus Tailwind CSS 4's `defaultTheme` export as a fallback for absent CSS breakpoint variables. See the installation commands above.

Add the following to the global Tailwind stylesheet so the compiler retains all five breakpoint variables, even when their corresponding responsive utilities are unused.

```css
@import "tailwindcss";

:root {
	--static-variables: var(--breakpoint-sm) var(--breakpoint-md) var(--breakpoint-lg) var(--breakpoint-xl) var(--breakpoint-2xl);
}
```

If the stylesheet already imports Tailwind, add only the `:root` declaration. `--static-variables` exists solely to keep Tailwind's breakpoint variables available during compilation. Customize the breakpoint values in Tailwind's `@theme` block, and the hooks will read those same values. Keep all five breakpoint names defined in ascending order and use consistent CSS length units.

The file requires no other global styles, tokens, icons, shared utilities, components, hooks, attachments, or localization configuration.

---

## Credits

The original mobile hook was adapted from the responsive helper used by [shadcn-svelte's Sidebar](https://www.shadcn-svelte.com/docs/components/sidebar). The six viewport ranges are defined by xvelte using Tailwind's default breakpoints.

---

## File organization

| File                | Responsibility                                              |
| ------------------- | ----------------------------------------------------------- |
| `is-size.svelte.ts` | Eight reactive viewport-query classes and breakpoint types. |
| `is-size.md`        | Installation, usage, API, and dependency guide.             |

`is-size.svelte.ts` and its exported declarations are the source of truth for the public API.
