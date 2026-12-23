# Status Dot

A small colored status marker with configurable meaning, size, and optional pulse animation. It renders a semantic span structure but deliberately leaves the accessible label and status wording to the app.

Use Status Dot beside text that explains availability, health, severity, or connection state. Never communicate status by color or animation alone, and do not use it as an interactive control.

## Import

```svelte
<script lang="ts">
	import * as StatusDot from "@xurxomf/xvelte/components/status-dot";
</script>
```

`index.ts` exports `Root`, `rootVariants`, `RootProps`, `RootVariants`, and `RootSizes`.

## Anatomy

The root wraps the visible dot and, when enabled, a second absolute pulse layer:

```svelte
<StatusDot.Root variant="success" />
```

The component accepts no dedicated text prop; place explanatory text beside it.

## Basic usage

```svelte
<script lang="ts">
	import * as StatusDot from "@xurxomf/xvelte/components/status-dot";
</script>

<span class="inline-flex items-center gap-2">
	<StatusDot.Root variant="success" aria-hidden="true" />
	<span>Service operational</span>
</span>
```

## Examples

### Pulsing live status

```svelte
<div role="status" class="inline-flex items-center gap-2">
	<StatusDot.Root variant="info" pulse aria-hidden="true" />
	<span>Connecting to the server</span>
</div>
```

The surrounding status owns the announcement; the colored dot is decorative.

### All variants and sizes

```svelte
<div class="flex items-center gap-4">
	<StatusDot.Root variant="default" size="sm" aria-label="Default" />
	<StatusDot.Root variant="success" size="md" aria-label="Successful" />
	<StatusDot.Root variant="warning" size="lg" aria-label="Warning" />
	<StatusDot.Root variant="error" aria-label="Error" />
	<StatusDot.Root variant="info" aria-label="Information" />
	<StatusDot.Root variant="muted" aria-label="Unavailable" />
</div>
```

Prefer visible labels in real interfaces; the accessible labels above only demonstrate native attribute forwarding.

### Reusing the variant helper

```svelte
<script lang="ts">
	import { rootVariants } from "@xurxomf/xvelte/components/status-dot";
</script>

<span class={rootVariants({ variant: "warning", size: "sm" })}></span>
```

Use the exported helper only when another element intentionally needs the exact Status Dot variant classes.

## Public API

### `StatusDot.Root`

`RootProps` extends native `<span>` attributes with local variants. The component's `index.ts`, exported types, and `rootVariants` helper are the source of truth.

| Prop      | Type                                                                  | Default     | Behavior                                                         |
| --------- | --------------------------------------------------------------------- | ----------- | ---------------------------------------------------------------- |
| `variant` | `"default" \| "success" \| "warning" \| "error" \| "info" \| "muted"` | `"default"` | Selects the dot and pulse color.                                 |
| `size`    | `"sm" \| "md" \| "lg"`                                                | `"md"`      | Selects 8, 12, or 16-pixel dimensions.                           |
| `pulse`   | `boolean`                                                             | `false`     | Adds an expanding, fading `animate-ping` layer.                  |
| `ref`     | `HTMLSpanElement \| null`                                             | `null`      | Bindable root span.                                              |
| `class`   | `string`                                                              | —           | Merges onto the outer wrapper after its layout and size classes. |

All remaining native `<span>` attributes and handlers are forwarded. Children are technically inherited from the native type, but the local implementation owns its internal children and does not render caller content.

### `rootVariants`

`rootVariants({ variant, size })` is a Tailwind Variants function. `RootVariants` and `RootSizes` expose its two option types for wrappers and app code.

## Styling and DOM contract

- Stable root hook: `data-slot="status-dot"`.
- Root layout: relative flex container sized by `size`.
- Visible dot: nested relative span with the selected background.
- Pulse: optional absolute nested span with `animate-ping` and 75% opacity.
- `default` uses the semantic `primary` token; `muted` uses `muted-foreground`.
- `success`, `warning`, `error`, and `info` use fixed Tailwind emerald, amber, rose, and sky colors in the current local implementation.
- Root `class` uses `cn()` and may replace size or layout classes; the internal layers are not separately configurable.

The nested spans have no stable `data-slot`. Target the root or exported variant helper instead of depending on child position.

## Accessibility

Status Dot has no default role or accessible name. Pair it with visible text and normally mark the dot `aria-hidden="true"`. If the state changes dynamically, put `role="status"` or an appropriate live region on the surrounding text, not on an unexplained color marker.

Pulse is visual only. Respect reduced-motion needs in the app, for example with `class="motion-reduce:[&>span]:animate-none"`, and never make the pulse the only indication of change.

## Localization

Status Dot contains no built-in copy and requires no localization messages. The app supplies and translates every visible status and accessible label.

## Credits

The component is adapted from [more-shadcn-svelte Status Dot](https://more-shadcn.noair.fun/docs/components/status-dot).
