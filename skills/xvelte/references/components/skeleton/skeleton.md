# Skeleton

A non-interactive placeholder block with a pulse animation for representing content while it loads. Its size and shape are entirely controlled through native attributes and classes.

Use Skeleton when the final layout is known and a temporary shape reduces perceived movement. Do not use it for indeterminate actions that need a status announcement; use Spinner or visible loading text instead, and avoid skeleton screens that imitate content which may never appear.

## Import

```svelte
<script lang="ts">
	import * as Skeleton from "@xurxomf/xvelte/components/skeleton";
</script>
```

`index.ts` exports `Root` and `RootProps`.

## Anatomy

Skeleton renders one empty `<div>` and does not accept children:

```svelte
<Skeleton.Root class="h-4 w-40" />
```

## Basic usage

```svelte
<script lang="ts">
	import * as Skeleton from "@xurxomf/xvelte/components/skeleton";
</script>

<div class="flex items-center gap-3" aria-hidden="true">
	<Skeleton.Root class="size-10 rounded-full" />
	<div class="space-y-2">
		<Skeleton.Root class="h-4 w-40" />
		<Skeleton.Root class="h-3 w-28" />
	</div>
</div>
```

## Examples

### Loading card

```svelte
<div aria-busy="true" aria-label="Loading article" class="space-y-4 rounded-lg border p-4">
	<div aria-hidden="true" class="space-y-3">
		<Skeleton.Root class="aspect-video w-full" />
		<Skeleton.Root class="h-5 w-2/3" />
		<Skeleton.Root class="h-4 w-full" />
		<Skeleton.Root class="h-4 w-5/6" />
	</div>
</div>
```

Put loading semantics on the surrounding region. The individual visual blocks should normally remain hidden from assistive technology.

### Reduced motion

```svelte
<Skeleton.Root class="h-8 w-full motion-reduce:animate-none" />
```

Tailwind's reduced-motion variant can disable the pulse when the app wants stricter motion behavior.

## Public API

`RootProps` is the native Svelte `HTMLAttributes<HTMLDivElement>` type with `children` removed and a bindable element `ref`. The component's `index.ts` and exported type are the source of truth.

| Prop    | Type                     | Default | Behavior                                                                |
| ------- | ------------------------ | ------- | ----------------------------------------------------------------------- |
| `ref`   | `HTMLDivElement \| null` | `null`  | Bindable rendered element.                                              |
| `class` | `string`                 | —       | Merges size, shape, motion, and other app styling after local defaults. |

All remaining native `<div>` attributes and handlers are forwarded. Child content is unsupported because the component is an empty loading shape.

## Styling and DOM contract

- Stable hook: `data-slot="skeleton"`.
- Default classes: `animate-pulse rounded-md bg-muted`.
- Semantic token: `muted`.
- `class` passes through `cn()`, so width, height, radius, animation, or background utilities supplied later may replace defaults.

Skeleton owns no state attributes or internal elements.

## Accessibility

Skeleton is visual and has no role or accessible name. Mark a group of placeholders `aria-hidden="true"` and put `aria-busy="true"` plus an appropriate accessible name or status message on the loading region. Remove `aria-busy` when real content arrives.

Do not expose every rectangle to a screen reader and do not rely on animation as the only indication that loading is underway.

## Localization

Skeleton contains no text and requires no localization messages. Any loading label or status on the surrounding region belongs to the app and must be translated there.

## Credits

The component is adapted from [shadcn-svelte Skeleton](https://www.shadcn-svelte.com/docs/components/skeleton).
