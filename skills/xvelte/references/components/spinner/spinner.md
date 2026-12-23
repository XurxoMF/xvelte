# Spinner

A compact animated loading indicator that renders the project's semantic loader icon with a localized accessible name. It forwards SVG attributes so callers can adjust its size, color, role, and labelling.

Use Spinner for short indeterminate waits near the control or region being updated. Use Progress when measurable completion exists, and add visible status text when the loading operation is not obvious from context.

## Import

```svelte
<script lang="ts">
	import * as Spinner from "@xurxomf/xvelte/components/spinner";
</script>
```

`index.ts` exports `Root` and `RootProps`.

## Anatomy

Spinner is a single semantic icon:

```svelte
<Spinner.Root />
```

It renders `LoaderIcon` from `@xurxomf/xvelte/icons` rather than importing an icon library directly.

## Basic usage

```svelte
<script lang="ts">
	import * as Spinner from "@xurxomf/xvelte/components/spinner";
</script>

<div class="flex items-center gap-2">
	<Spinner.Root />
	<span>Loading account</span>
</div>
```

The icon already has `role="status"` and the localized accessible label `Loading`. When adjacent visible text communicates the same state, override the icon label or hide the duplicate announcement as appropriate.

## Examples

### Inside a disabled button

```svelte
<button type="button" disabled class="inline-flex items-center gap-2" aria-busy="true">
	<Spinner.Root aria-hidden="true" />
	Saving changes…
</button>
```

The visible button text supplies the status, so the decorative spinner is hidden from assistive technology.

### Custom size and accessible label

```svelte
<Spinner.Root class="size-6" aria-label="Refreshing messages" />
```

### Decorative spinner

```svelte
<Spinner.Root aria-hidden="true" role={undefined} />
```

Use this only when another element already exposes the loading state.

## Public API

`RootProps` equals Svelte's native `SVGAttributes<SVGSVGElement>`. The component's `index.ts` and exported type are the source of truth.

| Prop         | Type                    | Default               | Behavior                                                                                          |
| ------------ | ----------------------- | --------------------- | ------------------------------------------------------------------------------------------------- |
| `role`       | SVG role                | `"status"`            | Exposes the icon as a live status object unless overridden.                                       |
| `aria-label` | `string`                | Localized `"Loading"` | Accessible name for the loading state.                                                            |
| `class`      | `string`                | —                     | Merges after the local size and spin animation.                                                   |
| `name`       | Inherited SVG attribute | —                     | Forwarded for compatibility with alternate icon component prop types. `null` becomes `undefined`. |
| `color`      | Inherited SVG attribute | —                     | Controls icon color when supplied. `null` becomes `undefined`.                                    |
| `stroke`     | Inherited SVG attribute | —                     | Controls stroke when supported by the backing icon. `null` becomes `undefined`.                   |

All remaining SVG attributes and event handlers are forwarded to `LoaderIcon`. Spinner does not expose a bindable `ref` and accepts no children.

## Styling and DOM contract

- Default classes: `size-4 animate-spin`.
- The rendered icon exposes `data-slot="spinner"`.
- `class` is merged with `cn()`, allowing callers to replace size or animation utilities.
- Color defaults to the inherited `currentColor` behavior of the backing icon.

The SVG structure and vendor-specific attributes belong to the configured `LoaderIcon`; use the semantic export rather than styling internal SVG paths.

## Accessibility

Spinner defaults to a named status. Use an action-specific `aria-label` when plain “Loading” lacks context. If visible text or a parent live region already announces the same operation, set `aria-hidden="true"` on Spinner to prevent duplicate output.

Add `aria-busy="true"` to the region whose contents are changing and restore it when loading ends. The spinner does not disable controls, manage focus, or announce completion.

## Localization

| Message ID                | English value | Used by               |
| ------------------------- | ------------- | --------------------- |
| `xvelte_lucky_cedar_load` | `Loading`     | Default `aria-label`. |

Override `aria-label` for contextual loading copy. The app translates visible status text separately.

## Credits

The component is adapted from [shadcn-svelte Spinner](https://www.shadcn-svelte.com/docs/components/spinner).
