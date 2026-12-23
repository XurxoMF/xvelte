# Marker

Inline conversation statuses, system notes, bordered rows, labeled separators, decorative icons, and polymorphic links or buttons. Use Marker for compact metadata inside a thread; use Bubble for framed conversational content and Message for a complete sender row.

## Import

```svelte
<script lang="ts">
	import * as Marker from "@xurxomf/xvelte/components/marker";
</script>
```

The component's `index.ts` exports `Root`, `Icon`, `Content`, every named props type, `RootVariants`, and `rootVariants`.

---

## Anatomy

```svelte
<Marker.Root>
	<Marker.Icon />
	<Marker.Content />
</Marker.Root>
```

`Icon` is optional and always decorative. `Content` supplies the visible and accessible meaning.

---

## Basic usage

```svelte
<Marker.Root role="status">
	<Marker.Content>Checking the project files...</Marker.Content>
</Marker.Root>
```

Add `role="status"` only for a dynamic update that should be announced when it appears.

---

## Examples

### Labeled separator

```svelte
<Marker.Root variant="separator">
	<Marker.Content>Today</Marker.Content>
</Marker.Root>
```

The divider lines are decorative pseudo-elements. Do not add `role="separator"` to a separator with meaningful visible text.

### Bordered note with an icon

```svelte
<script lang="ts">
	import { FileIcon } from "@xurxomf/xvelte/icons";

	import * as Marker from "@xurxomf/xvelte/components/marker";
</script>

<Marker.Root variant="border">
	<Marker.Icon><FileIcon /></Marker.Icon>
	<Marker.Content>Opened implementation notes</Marker.Content>
</Marker.Root>
```

### Streaming shimmer

```svelte
<Marker.Root role="status">
	<Marker.Content class="shimmer">Generating the preview...</Marker.Content>
</Marker.Root>
```

Copy the Shimmer style and follow its `shimmer.md` guide before using this optional class.

### Link or button

```svelte
<Marker.Root class="transition-colors">
	{#snippet child({ props })}
		<a href="/files" {...props}>
			<Marker.Content>View the changed files</Marker.Content>
		</a>
	{/snippet}
</Marker.Root>
```

Spread `props` onto exactly one native or component-owned element.

---

## Public API

The component's `index.ts` and exported types are the source of truth.

### Root

`RootProps` extends native `div` attributes.

| Prop       | Type                                   | Default     | Description                                                |
| ---------- | -------------------------------------- | ----------- | ---------------------------------------------------------- |
| `variant`  | `"default" \| "separator" \| "border"` | `"default"` | Layout and divider treatment.                              |
| `child`    | `Snippet<[{ props }]>`                 | —           | Delegates rendering to a link, button, or another element. |
| `ref`      | `HTMLDivElement \| null`               | `null`      | Bindable only for the default `div`.                       |
| `children` | `Snippet`                              | —           | Default root content.                                      |
| `class`    | `string`                               | —           | Classes merged after `rootVariants`.                       |

`rootVariants` and `RootVariants` are exported for typed composition. With `child`, caller-owned markup receives the complete native props but cannot receive Root's `ref` binding.

### Icon

`IconProps` extends native `span` attributes. Icon renders a `span`, sets `aria-hidden="true"`, forwards remaining attributes, and exposes bindable `ref`, `children`, and `class` props. Consumer attributes can override `aria-hidden`, but meaningful graphics should generally be placed outside Icon or described by adjacent Content.

### Content

`ContentProps` extends native `span` attributes. Content renders a wrapping `span`, forwards all attributes, and exposes bindable `ref`, `children`, and `class` props.

---

## Styling and DOM contract

| Part      | Element                       | Stable hooks                                         |
| --------- | ----------------------------- | ---------------------------------------------------- |
| `Root`    | `div` or caller-owned element | `data-slot="marker"`, `data-variant`, `group/marker` |
| `Icon`    | `span`                        | `data-slot="marker-icon"`, `aria-hidden="true"`      |
| `Content` | `span`                        | `data-slot="marker-content"`                         |

The default layout is a full-width, left-aligned flex row. `separator` adds flexible lines before and after the content; `border` adds a bottom border and padding. Descendant links are underlined and gain foreground color on hover. `class` values are merged with `cn()`, so later conflicting Tailwind utilities win. Marker uses the `muted-foreground`, `foreground`, and `border` semantic tokens.

---

## Accessibility

Marker is presentational by default because its correct semantics depend on its purpose.

- Use `role="status"` for newly appearing progress or streaming updates. Do not place rapidly changing verbose content in the status region.
- Leave labeled date or section separators without `role="separator"`; that role would make their visible children presentational and would require an `aria-label` instead.
- Icon is hidden from assistive technology. Keep meaningful text in Content, or label an icon-only Root explicitly.
- Use the `child` snippet with a real `a` or `button` for interactive markers. The visible content becomes its accessible name, and the shared global focus rule provides keyboard focus styling.

---

## Localization

Marker contains no built-in human-readable copy and imports no localization messages. The app supplies and translates status text, date labels, section labels, links, and accessible names. Separator margins use logical directions and follow the document's `dir` value.

---

## Credits

Marker is adapted from the [shadcn-svelte Marker component](https://www.shadcn-svelte.com/docs/components/marker). Its filenames, exported type names, logical separator spacing, focus handling, and inline style integration follow xvelte's local conventions.

---
