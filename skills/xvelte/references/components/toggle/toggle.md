# Toggle

An accessible two-state button with bindable pressed state, default and outline variants, three sizes, icon-aware spacing, and native button forwarding through Bits UI.

Use Toggle for an independent on/off action such as pinning, muting, or showing formatting. Use Switch for a setting that takes effect immediately, Checkbox for form selections, and Toggle Group when several related toggle buttons need coordinated focus or selection.

## Import

```svelte
<script lang="ts">
	import * as Toggle from "@xurxomf/xvelte/components/toggle";
</script>
```

`index.ts` exports `Root`, `RootProps`, `RootVariants`, `RootSizes`, and `rootVariants`.

## Anatomy

Toggle is a single Bits UI button:

```svelte
<Toggle.Root>Pin</Toggle.Root>
```

Its children may be text, a semantic icon from `@xurxomf/xvelte/icons`, or both.

## Basic usage

```svelte
<script lang="ts">
	import * as Toggle from "@xurxomf/xvelte/components/toggle";

	let pinned = $state(false);
</script>

<Toggle.Root bind:pressed={pinned}>Pin conversation</Toggle.Root><p>{pinned ? "Conversation pinned" : "Conversation not pinned"}</p>
```

Bits UI manages `aria-pressed`; visible text explains the action without a separate label.

## Examples

### Outline and sizes

```svelte
<div class="flex items-center gap-2">
	<Toggle.Root variant="outline" size="sm">Small</Toggle.Root>
	<Toggle.Root variant="outline">Default</Toggle.Root>
	<Toggle.Root variant="outline" size="lg">Large</Toggle.Root>
</div>
```

### Icon-only toggle

```svelte
<Toggle.Root aria-label="Mute notifications" bind:pressed={muted}>
	<VolumeMutedIcon />
</Toggle.Root>
```

Icon-only controls require an accessible name. The icon must be imported through `@xurxomf/xvelte/icons`; Toggle itself has no icon dependency.

### Change callback and disabled state

```svelte
<Toggle.Root bind:pressed onPressedChange={(next) => savePreference(next)} disabled={saving}>Show archived</Toggle.Root>
```

### Reuse the variant helper

```svelte
<script lang="ts">
	import { rootVariants } from "@xurxomf/xvelte/components/toggle";
</script>

<a href="/preview" class={rootVariants({ variant: "outline", size: "sm" })}>Preview</a>
```

The helper applies Toggle presentation only; it does not add pressed-button semantics to another element.

## Public API

`RootProps` extends the installed stable `bits-ui@2.18.1` Toggle Root with local variants. See the complete [Bits UI Toggle API](https://bits-ui.com/docs/components/toggle#api-reference). The component's `index.ts`, exported types/helper, and source are the source of truth.

| Prop                 | Type                         | Default     | Behavior                                                               |
| -------------------- | ---------------------------- | ----------- | ---------------------------------------------------------------------- |
| `pressed`            | `boolean`                    | `false`     | Bindable on/off state.                                                 |
| `onPressedChange`    | `(pressed: boolean) => void` | —           | Runs when interaction changes state.                                   |
| `disabled`           | `boolean \| null`            | `false`     | Disables interaction and fades the button.                             |
| `variant`            | `"default" \| "outline"`     | `"default"` | Transparent or bordered presentation.                                  |
| `size`               | `"sm" \| "default" \| "lg"`  | `"default"` | 28, 32, or 36-pixel height and matching spacing.                       |
| `children` / `child` | Bits UI snippets             | —           | Renders content or delegates the button while receiving pressed state. |
| `ref`                | `HTMLButtonElement \| null`  | `null`      | Bindable primitive button.                                             |

Native button attributes and handlers are forwarded. `RootVariants` and `RootSizes` expose the helper's option types.

## Styling and DOM contract

- Stable hook: `data-slot="toggle"`.
- Stable named class: `group/toggle`.
- Bits UI state: `data-state="on|off"` and `aria-pressed`.
- Variants: transparent default or `border-input` outline.
- Pressed/hover background: semantic `muted`.
- Focus and invalid treatment: `ring` and `danger`.
- Root class merges after `rootVariants()` through `cn()`.

Icon sizing targets descendant SVG elements unless they already have a `size-*` class. `data-icon="inline-start|inline-end"` on an icon or wrapper adjusts text padding.

## Accessibility

Bits UI renders a native button with `aria-pressed`, keyboard activation, disabled behavior, and focus handling. Provide visible text or `aria-label`, keep the label stable across states when possible, and expose state through pressed semantics rather than changing only color or icon.

Do not use Toggle for navigation. Delegated `child` output must spread every supplied prop to preserve semantics and interaction.

## Localization

Toggle contains no built-in copy and requires no localization messages. The app supplies and translates button labels, accessible names, state descriptions, and disabled explanations.

## Credits

The component structure and variants are adapted from [shadcn-svelte Toggle](https://www.shadcn-svelte.com/docs/components/toggle).
